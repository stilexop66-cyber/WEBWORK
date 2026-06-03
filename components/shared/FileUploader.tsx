"use client";

import React, { useState, useRef } from "react";
import { Upload, FileText, Check, AlertCircle, Loader2 } from "lucide-react";

interface FileUploaderProps {
  onUploadComplete: (url: string) => void;
  accept?: string;
  maxSizeMB?: number;
  label?: string;
  previewUrl?: string;
}

export default function FileUploader({
  onUploadComplete,
  accept = "image/*,application/pdf",
  maxSizeMB = 5,
  label = "Upload file (Drag & drop here)",
  previewUrl = "",
}: FileUploaderProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [fileUrl, setFileUrl] = useState(previewUrl);
  const [fileName, setFileName] = useState("");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const processFile = async (file: File) => {
    setError("");
    setUploading(true);

    // Validate size
    if (file.size > maxSizeMB * 1024 * 1024) {
      setError(`File is too large. Max size is ${maxSizeMB}MB.`);
      setUploading(false);
      return;
    }

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Upload failed.");
      }

      setFileUrl(data.url);
      setFileName(file.name);
      onUploadComplete(data.url);
    } catch (err: any) {
      setError(err.message || "Failed to upload file.");
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      await processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      await processFile(e.target.files[0]);
    }
  };

  const triggerInputClick = () => {
    fileInputRef.current?.click();
  };

  const isImage = (url: string) => {
    return /\.(jpg|jpeg|png|webp|gif|svg)/i.test(url) || url.startsWith("data:image/");
  };

  return (
    <div className="w-full">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={triggerInputClick}
        className={`relative flex flex-col items-center justify-center border-2 border-dashed rounded-2xl p-6 transition-all duration-300 cursor-pointer min-h-[160px] ${
          isDragOver
            ? "border-violet-500 bg-violet-50/30 dark:bg-violet-950/20"
            : "border-zinc-300 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-700 bg-white/50 dark:bg-zinc-900/50"
        }`}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept={accept}
          className="hidden"
        />

        {uploading ? (
          <div className="flex flex-col items-center space-y-3 text-zinc-500">
            <Loader2 className="h-10 w-10 animate-spin text-violet-500" />
            <p className="text-sm font-medium animate-pulse">Uploading file, please wait...</p>
          </div>
        ) : fileUrl ? (
          <div className="flex flex-col items-center space-y-3 w-full text-center">
            {isImage(fileUrl) ? (
              <div className="relative group rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-800 max-h-36 max-w-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={fileUrl}
                  alt="Upload preview"
                  className="object-cover max-h-36 max-w-xs transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            ) : (
              <div className="flex items-center space-x-3 p-3 bg-zinc-100 dark:bg-zinc-900 rounded-xl max-w-md border border-zinc-200 dark:border-zinc-800">
                <FileText className="h-8 w-8 text-violet-500 flex-shrink-0" />
                <div className="text-left overflow-hidden">
                  <p className="text-sm font-semibold truncate text-zinc-800 dark:text-zinc-200">
                    {fileName || "Uploaded Document"}
                  </p>
                  <p className="text-xs text-zinc-400 truncate">{fileUrl}</p>
                </div>
              </div>
            )}
            <div className="flex items-center text-emerald-500 text-xs font-semibold space-x-1">
              <Check className="h-4 w-4" />
              <span>Upload complete! Click or drag to replace.</span>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center text-center space-y-3">
            <div className="p-3 bg-zinc-100 dark:bg-zinc-900 rounded-full text-zinc-500 group-hover:text-violet-500 transition-colors">
              <Upload className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">{label}</p>
              <p className="text-xs text-zinc-400 mt-1">
                Supports images, PDF (Max {maxSizeMB}MB)
              </p>
            </div>
          </div>
        )}
      </div>

      {error && (
        <div className="flex items-center space-x-1.5 text-rose-500 text-xs font-medium mt-2">
          <AlertCircle className="h-4 w-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
