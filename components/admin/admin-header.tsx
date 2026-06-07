"use client";

import React from "react";
import { useSession } from "next-auth/react";
import localFont from "next/font/local";

const elometha = localFont({
  src: "../../app/fonts/Elometha.otf",
  weight: "400",
  style: "normal",
  display: "swap",
});

export default function AdminHeader() {
  const { data: session } = useSession();

  const name = session?.user?.name || session?.user?.email || "Admin";
  const initials = name
    .split(" ")
    .map((n: string) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <header className="h-16 bg-[#0a0a0a] border-b border-zinc-900 flex items-center justify-between px-8 flex-shrink-0">
      {/* Left: empty space or breadcrumb placeholder */}
      <div></div>

      {/* Right: avatar + name + role */}
      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="text-xs font-bold text-white leading-tight">{name}</p>
          <p className="text-[10px] text-zinc-500 font-medium">Administrator</p>
        </div>
        {/* Circular avatar with initials */}
        <div className="w-9 h-9 rounded-full bg-[#ccff00] flex items-center justify-center flex-shrink-0">
          <span className="text-black text-xs font-black tracking-tight">
            {initials}
          </span>
        </div>
      </div>
    </header>
  );
}
