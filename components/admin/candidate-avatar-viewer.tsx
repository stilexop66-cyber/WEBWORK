"use client";

import React, { useState, useEffect } from "react";
import { X } from "lucide-react";

interface CandidateAvatarViewerProps {
  photoUrl: string;
  name: string;
}

export default function CandidateAvatarViewer({ photoUrl, name }: CandidateAvatarViewerProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      // Prevent scrolling on the body when modal is open
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  return (
    <>
      {/* Thumbnail */}
      <button
        onClick={() => setIsOpen(true)}
        className="relative block group cursor-pointer focus:outline-none"
        title="View full image"
      >
        <img
          src={photoUrl}
          alt={name}
          className="w-20 h-20 rounded-full object-cover border border-zinc-200 dark:border-zinc-800 shadow-sm transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black/30 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
          {/* Subtle overlay effect */}
        </div>
      </button>

      {/* WhatsApp-style Fullscreen Modal */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setIsOpen(false)}
        >
          {/* Close button (top right) */}
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-6 right-6 text-white/70 hover:text-white p-2 bg-black/20 hover:bg-black/50 rounded-full transition-all focus:outline-none"
          >
            <X className="h-6 w-6" />
          </button>

          {/* Image Container */}
          <div 
            className="relative max-w-[90vw] max-h-[90vh] animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()} // Prevent click from closing when clicking the image itself
          >
            <img
              src={photoUrl}
              alt={name}
              className="max-w-full max-h-[90vh] object-contain rounded-sm shadow-2xl"
            />
          </div>
        </div>
      )}
    </>
  );
}
