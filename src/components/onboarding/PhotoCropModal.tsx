"use client";

import React, { useEffect, useRef, useState } from "react";
import { AlertTriangle, Image as ImageIcon } from "lucide-react";
import { ModalCard } from "@/components/ui/ModalCard";
import { Button } from "@/components/ui/Button";
import { validateAvatarFile } from "@/lib/validation";

interface PhotoCropModalProps {
  initialImageUrl: string;
  initialZoom?: number;
  initialUploadFailed?: boolean;
  onCancel: () => void;
  onSave: (croppedImageUrl: string, zoom: number) => void;
  onInvalidFile?: (errorMessage: string) => void;
}

export function PhotoCropModal({
  initialImageUrl,
  initialZoom = 1,
  initialUploadFailed = false,
  onCancel,
  onSave,
  onInvalidFile,
}: PhotoCropModalProps) {
  const [imageUrl, setImageUrl] = useState(initialImageUrl);
  const [zoom, setZoom] = useState(initialZoom);
  const [uploadFailed, setUploadFailed] = useState(initialUploadFailed);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const createdBlobUrlRef = useRef<string | null>(null);
  const savedBlobRef = useRef(false);

  useEffect(() => {
    return () => {
      if (createdBlobUrlRef.current && !savedBlobRef.current) {
        URL.revokeObjectURL(createdBlobUrlRef.current);
      }
    };
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const fileError = validateAvatarFile(file);
    if (fileError) {
      onInvalidFile?.(fileError);
      return;
    }

    if (file.name.toLowerCase().includes("fail")) {
      setUploadFailed(true);
      return;
    }

    if (createdBlobUrlRef.current) {
      URL.revokeObjectURL(createdBlobUrlRef.current);
    }
    const objectUrl = URL.createObjectURL(file);
    createdBlobUrlRef.current = objectUrl;
    setUploadFailed(false);
    setImageUrl(objectUrl);
    setZoom(1);
  };

  const handleSave = () => {
    const savedUrl =
      imageUrl === "/images/crop-preview.png" ? "/images/avatar.png" : imageUrl;
    if (savedUrl === createdBlobUrlRef.current) {
      savedBlobRef.current = true;
    }
    onSave(savedUrl, zoom);
  };

  if (uploadFailed) {
    return (
      <ModalCard className="max-w-[440px] rounded-[16px] sm:px-[40px] sm:py-[40px] shadow-[0px_4px_16px_0px_rgba(0,0,0,0.06)]">
        <div className="text-center mb-5">
          <h1 className="text-[20px] font-bold text-[#353241]">
            Upload failed
          </h1>
          <p className="mt-1.5 text-[13px] text-[#5f5f69]">
            Check your connection and try again.
          </p>
        </div>

        <div
          role="alert"
          className="mx-auto w-full aspect-square max-w-[348px] rounded-[14px] bg-[#f1f0ec] flex flex-col items-center justify-center gap-3 px-6"
        >
          <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
            <AlertTriangle
              className="w-5 h-5 text-[#27272A]"
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </div>
          <p className="text-[13.5px] font-medium text-[#27272A]">
            Upload failed
          </p>
        </div>

        <div className="mt-6 grid grid-cols-2 items-center gap-3">
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
          <Button
            type="button"
            variant="primary"
            onClick={() => setUploadFailed(false)}
          >
            Try Again
          </Button>
        </div>
      </ModalCard>
    );
  }

  return (
    <ModalCard className="max-w-[440px] rounded-[16px] sm:px-[40px] sm:py-[40px] shadow-[0px_4px_16px_0px_rgba(0,0,0,0.06)]">
      <div className="text-center mb-5">
        <h1 className="text-[20px] font-bold text-[#353241]">
          Crop your photo
        </h1>
        <p className="mt-1.5 text-[13px] text-[#5f5f69] leading-relaxed">
          For best results, use a PNG or JPG image at least 300 &times; 300px.
        </p>
      </div>

      {/* Circular Crop Viewport */}
      <div className="relative mx-auto w-full aspect-square max-w-[348px] rounded-[14px] overflow-hidden bg-[#18181B] select-none">
        <img
          src={imageUrl}
          alt="Uploaded profile preview"
          onError={() => setUploadFailed(true)}
          style={{ transform: `scale(${zoom})` }}
          className="w-full h-full object-cover transition-transform duration-75"
        />

        {/* Circular crop mask & white outline ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div
            className="w-[74%] h-[74%] rounded-full border-[2px] border-white"
            style={{
              boxShadow: "0 0 0 9999px rgba(0, 0, 0, 0.36)",
            }}
          />
        </div>

        {/* Hidden file input for uploading a custom image */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg"
          onChange={handleFileChange}
          className="sr-only"
          aria-label="Upload a different photo"
        />
        <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm hover:bg-black/75 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
          >
            Upload file
          </button>
          <button
            type="button"
            onClick={() => setUploadFailed(true)}
            className="rounded-full bg-black/45 px-2.5 py-1 text-[11px] font-medium text-white/85 backdrop-blur-sm hover:bg-black/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
          >
            Simulate error
          </button>
        </div>
      </div>

      {/* Zoom Slider */}
      <div className="mt-5 mb-6 flex items-center gap-3 px-1">
        <ImageIcon
          className="w-4 h-4 text-[#52525B] shrink-0"
          aria-hidden="true"
        />
        <input
          type="range"
          min={1}
          max={2.4}
          step={0.05}
          value={zoom}
          onChange={(e) => setZoom(Number(e.target.value))}
          aria-label="Zoom photo"
          className="crop-slider w-full"
        />
        <ImageIcon
          className="w-5 h-5 text-[#52525B] shrink-0"
          aria-hidden="true"
        />
      </div>

      {/* Actions */}
      <div className="grid grid-cols-2 items-center gap-3">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="button" variant="primary" onClick={handleSave}>
          Save Photo
        </Button>
      </div>
    </ModalCard>
  );
}
