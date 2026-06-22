"use server";

import { GoogleGenerativeAI } from "@google/generative-ai";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../lib/auth";
import * as cheerio from "cheerio";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

export interface JobGenInput {
    title: string;
    department: string;
    type: string;
    experienceLevel: string;
    location: string;
}

export async function generateJobDetails(info: JobGenInput) {
    const session = await getServerSession(authOptions);
    if (!session) {
        return { success: false, error: "Unauthorized" };
    }

    if (!process.env.GEMINI_API_KEY) {
        return { success: false, error: "GEMINI_API_KEY is not configured in .env" };
    }

    if (!info.title || info.title.trim() === "") {
        return { success: false, error: "Please enter a Job Title first." };
    }

    const prompt = `
        You are an expert HR recruiter and copywriter for a premium digital agency called 'Webworks Studio'.
        Please analyze the following job constraints:
        - Job Title: ${info.title}
        - Department: ${info.department || "Not specified"}
        - Employment Type: ${info.type || "Full-time"}
        - Experience Level: ${info.experienceLevel || "Not specified"}
        - Location: ${info.location || "Remote/Office"}

        Based on these details, generate a highly professional, engaging, and SEO-friendly job posting.
        Return the result EXACTLY as a JSON object with the following structure. 
        IMPORTANT: The overview and description should use basic HTML tags like <p>, <strong>, <ul>, <li>.
        
        {
            "overview": "<p>A compelling 2-3 sentence overview of the role and its impact.</p>",
            "description": "<p>A detailed 2-paragraph description of the role, day-to-day work, and expectations.</p>",
            "requirements": ["requirement 1", "requirement 2", "requirement 3"],
            "responsibilities": ["responsibility 1", "responsibility 2", "responsibility 3"],
            "benefits": ["benefit 1", "benefit 2", "benefit 3"],
            "skills": ["Skill 1", "Skill 2", "Skill 3"]
        }
    `;

    try {
        const result = await model.generateContent({
            contents: [{ role: "user", parts: [{ text: prompt }] }],
            generationConfig: {
                responseMimeType: "application/json",
            }
        });
        
        const responseText = result.response.text();
        const data = JSON.parse(responseText);
        
        return { success: true, data };
    } catch (error: any) {
        console.error("Gemini AI Error:", error);
        return { success: false, error: error.message || "Failed to generate AI content" };
    }
}

export interface ProjectGenInput {
    title: string;
    serviceType: string;
    client: string;
    industry: string;
    timeline: string;
    tags: string[];
    techStack: string[];
    liveUrl?: string;
}

export async function generateProjectDetails(info: ProjectGenInput) {
    const session = await getServerSession(authOptions);
    if (!session) {
        return { success: false, error: "Unauthorized" };
    }

    if (!process.env.GEMINI_API_KEY) {
        return { success: false, error: "GEMINI_API_KEY is not configured in .env" };
    }

    if (!info.title || info.title.trim() === "") {
        return { success: false, error: "Please enter a Project Title first." };
    }

    let siteContext = "";
    if (info.liveUrl) {
        // ── SSRF Guard ──
        // Validate the URL points to a public internet host before the server
        // fetches it. Without this, an admin could enter http://localhost/admin
        // and the server would proxy-fetch internal services on their behalf.
        let safeToCrawl = false;
        try {
            const parsed = new URL(info.liveUrl);
            const isHttp = parsed.protocol === "http:" || parsed.protocol === "https:";
            const host = parsed.hostname.toLowerCase();
            const isPrivate =
                host === "localhost" ||
                /^127\./.test(host) ||
                /^10\./.test(host) ||
                /^192\.168\./.test(host) ||
                /^172\.(1[6-9]|2[0-9]|3[01])\./.test(host) ||
                host === "0.0.0.0";
            safeToCrawl = isHttp && !isPrivate;
        } catch {
            // Invalid URL — skip crawl silently
        }

        if (safeToCrawl) {
        try {
            // Attempt to fetch and scrape the live site for deeper context
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 8000); // 8s timeout
            const response = await fetch(info.liveUrl, { signal: controller.signal });
            clearTimeout(timeoutId);
            
            if (response.ok) {
                const html = await response.text();
                const $ = cheerio.load(html);
                // Remove non-text elements
                $('script, style, noscript, iframe, img, svg').remove();
                let textContent = $('body').text();
                // Clean up excessive whitespace
                textContent = textContent.replace(/\s+/g, ' ').trim();
                // Truncate to ~12000 chars to save tokens while keeping rich context
                siteContext = textContent.substring(0, 12000);
            }
        } catch (e) {
            console.warn("Failed to scrape liveUrl for AI context:", e);
        }
        }
    }


    const prompt = `
        You are an expert technical copywriter and SEO specialist for a premium digital agency called 'Webworks Studio'.
        Please deeply analyze the following project context before writing:
        - Project Title: ${info.title}
        - Service Type: ${info.serviceType || "Web Development"}
        - Client Name: ${info.client || "Confidential"}
        - Industry: ${info.industry || "Not specified"}
        - Timeline/Duration: ${info.timeline || "Not specified"}
        - Tags: ${info.tags?.length > 0 ? info.tags.join(", ") : "None specified"}
        - Tech Stack: ${info.techStack?.length > 0 ? info.techStack.join(", ") : "None specified"}
        ${siteContext ? `\nWe have scraped the client's live website. Analyze this content to deeply understand their brand, messaging, and what the project actually is:\n<site_content>\n${siteContext}\n</site_content>\n` : ""}

        Based on this information (and especially the site content if provided), generate an exceptional, highly professional, and SEO-friendly portfolio case study.
        Return the result EXACTLY as a JSON object with the following structure.
        IMPORTANT: The rich text fields must use basic HTML tags like <p>, <strong>.
        
        {
            "tagline": "A punchy, 1-sentence tagline summarizing the project's impact.",
            "description": "<p>A comprehensive 2-paragraph overview of the project scope and deliverables.</p>",
            "challenge": "<p>A paragraph explaining the problem the client faced.</p>",
            "solution": "<p>A paragraph explaining how we solved it using the specified service type and tech stack.</p>",
            "results": "<p>A paragraph detailing the positive outcomes, metrics, or success stories.</p>",
            "techStack": ["Next.js", "Tailwind CSS"], // Complete or refine the tech stack based on context
            "metaTitle": "SEO friendly meta title (max 60 chars)",
            "metaDescription": "SEO friendly meta description (150-160 chars)"
        }
    `;

    try {
        const result = await model.generateContent({
            contents: [{ role: "user", parts: [{ text: prompt }] }],
            generationConfig: {
                responseMimeType: "application/json",
            }
        });
        
        const responseText = result.response.text();
        const data = JSON.parse(responseText);
        
        return { success: true, data };
    } catch (error: any) {
        console.error("Gemini AI Error:", error);
        return { success: false, error: error.message || "Failed to generate AI content" };
    }
}
