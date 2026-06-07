"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import localFont from "next/font/local";

const elometha = localFont({
  src: "../../fonts/Elometha.otf",
  weight: "400",
  style: "normal",
  display: "swap",
});
export default function LoginPage() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setSuccessMsg("");

    try {
      const res = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to send OTP");
      }

      setSuccessMsg("OTP has been sent to your email.");
      setStep(2);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    // NextAuth's signIn function handles the API call to our credentials provider
    const result = await signIn("credentials", {
      email,
      password,
      otp,
      redirect: false,
    });

    if (result?.error) {
      setError(result.error || "Invalid OTP or credentials.");
      setIsLoading(false);
    } else {
      // Upon successful login, redirect to the secure admin dashboard
      router.push("/admin/dashboard");
      router.refresh();
    }
  };

  return (
      <div className="min-h-screen flex items-center justify-center bg-black p-4">
        <Card className="w-full max-w-md bg-zinc-950 border-zinc-800 text-white shadow-2xl">
          <CardHeader className="space-y-2 text-center">
            <CardTitle className={`${elometha.className} text-[3rem] leading-none text-[#ccff00] drop-shadow-md hover:scale-105 transition-transform duration-300`}>
              Webworks Studio
            </CardTitle>
            <CardDescription className="text-zinc-400">
              {step === 1 ? "Enter your credentials to receive a login code." : "Enter the 6-digit code sent to your email."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {step === 1 ? (
              <form onSubmit={handleSendOtp} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-zinc-300">Admin Email</Label>
                  <Input
                      id="email"
                      type="email"
                      placeholder="admin@webworksstudio.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="bg-zinc-900 border-zinc-800 text-white focus-visible:ring-[#ccff00]"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-zinc-300">Password</Label>
                  <Input
                      id="password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="bg-zinc-900 border-zinc-800 text-white focus-visible:ring-[#ccff00]"
                  />
                </div>

                {error && <p className="text-red-500 text-sm text-center font-medium">{error}</p>}

                <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-[#ccff00] text-black hover:bg-[#b3e600] font-bold h-11"
                >
                  {isLoading ? "Verifying..." : "Send Login Code"}
                </Button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="space-y-6">
                {successMsg && <p className="text-[#ccff00] text-sm text-center font-medium bg-[#ccff00]/10 p-3 rounded-lg border border-[#ccff00]/20">{successMsg}</p>}
                <div className="space-y-2">
                  <Label htmlFor="otp" className="text-zinc-300">6-Digit Code</Label>
                  <Input
                      id="otp"
                      type="text"
                      placeholder="XXXXXX"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      required
                      maxLength={6}
                      className="bg-zinc-900 border-zinc-800 text-white text-center text-2xl tracking-widest focus-visible:ring-[#ccff00] h-14"
                  />
                </div>

                {error && <p className="text-red-500 text-sm text-center font-medium">{error}</p>}

                <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-[#ccff00] text-black hover:bg-[#b3e600] font-bold h-11"
                >
                  {isLoading ? "Authenticating..." : "Verify & Login"}
                </Button>
                <div className="text-center mt-4">
                  <button 
                    type="button" 
                    onClick={() => setStep(1)} 
                    className="text-sm text-zinc-500 hover:text-white transition-colors"
                  >
                    Back to login
                  </button>
                </div>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
  );
}