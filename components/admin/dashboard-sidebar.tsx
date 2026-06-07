"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { ArrowLeft } from "lucide-react";
import localFont from "next/font/local";

const elometha = localFont({
  src: "../../app/fonts/Elometha.otf",
  weight: "400",
  style: "normal",
  display: "swap",
});

export default function DashboardSidebar() {
  const pathname = usePathname();
  const { data: session } = useSession();

  const navItems = [
    { name: "Dashboard", path: "/admin/dashboard" },
    { name: "Add Projects", path: "/admin/projects/new" },
    { name: "All Projects", path: "/admin/projects" },
    { name: "Jobs", path: "/admin/jobs" },
    { name: "Candidates", path: "/admin/candidates" },
    { name: "Messages", path: "/admin/messages" },
    { name: "Admins", path: "/admin/admins" },
  ];

  const handleLogout = async () => {
    await signOut({ callbackUrl: "/" });
  };

  const isActive = (path: string) => {
    if (path === "/admin/projects/new") {
      return pathname === "/admin/projects/new";
    }
    if (path === "/admin/projects") {
      return (
        pathname === "/admin/projects" ||
        (pathname?.startsWith("/admin/projects/") &&
          !pathname?.startsWith("/admin/projects/new"))
      );
    }
    if (path === "/admin/jobs") {
      return (
        pathname === "/admin/jobs" ||
        (pathname?.startsWith("/admin/jobs/") &&
          !pathname?.startsWith("/admin/jobs/new"))
      );
    }
    return pathname === path || pathname?.startsWith(path + "/");
  };

  return (
    <aside className="h-screen sticky top-0 w-64 flex-shrink-0 flex flex-col bg-black text-white z-30">
      {/* Logo / Brand */}
      <div className="h-20 flex items-center justify-center border-b border-zinc-800 shrink-0 overflow-hidden px-2">
        <Link href="/admin/dashboard" className={`${elometha.className} text-[1.6rem] sm:text-[1.8rem] whitespace-nowrap leading-relaxed text-[#ccff00] drop-shadow-md hover:scale-105 transition-transform duration-300 mt-2`}>
          Webworks Studio
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-8 space-y-1">
        {navItems.map((item) => {
          const active = isActive(item.path);
          return (
            <Link
              key={item.path}
              href={item.path}
              className={`block px-4 py-3 rounded-full text-sm font-semibold transition-colors duration-150 ${
                active
                  ? "bg-white text-black"
                  : "text-zinc-400 hover:text-white hover:bg-zinc-900"
              }`}
            >
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* Logout + session email */}
      <div className="px-4 pb-8 space-y-3 border-t border-zinc-800 pt-4">
        {session?.user?.email && (
          <p className="text-[10px] text-zinc-500 px-4 truncate">
            {session.user.email}
          </p>
        )}
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-2 px-4 py-3 rounded-full text-sm font-semibold text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors duration-150 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4 flex-shrink-0" />
          Logout
        </button>
      </div>
    </aside>
  );
}
