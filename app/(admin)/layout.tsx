import React from "react";
import type { Viewport } from "next";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../../lib/auth";
import DashboardSidebar from "../../components/admin/dashboard-sidebar";
import AdminHeader from "../../components/admin/admin-header";

// Tell Dark Reader this page is already dark — prevents it from injecting
// data-darkreader-* attributes that cause React hydration mismatches
export const viewport: Viewport = {
  colorScheme: "dark",
};

interface AdminLayoutProps {
  children: React.ReactNode;
}

// Admin routes are always dynamic — never cache the auth check
export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: AdminLayoutProps) {
  const session = await getServerSession(authOptions);

  // Secure Server-side Route Protection
  if (!session) {
    redirect("/login");
  }


  return (
    <div className="dark flex h-screen overflow-hidden bg-[#0a0a0a] text-zinc-100 font-sans">
      {/* Sidebar Panel */}
      <DashboardSidebar />

      {/* Main content column */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top header bar */}
        <AdminHeader />

        {/* Page content */}
        <main className="flex-1 overflow-y-auto bg-[#0f0f0f]">
          <div className="max-w-6xl mx-auto p-8 sm:p-10 space-y-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
