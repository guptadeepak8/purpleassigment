"use client";

import React, { useRef, useState } from "react";
import { Image as ImageIcon } from "lucide-react";
import { ModalCard } from "@/components/ui/ModalCard";
import { Button } from "@/components/ui/Button";

interface PhotoCropModalProps {
  initialImageUrl: string;
  initialZoom?: number;
  onCancel: () => void;
  onSave: (croppedImageUrl: string, zoom: number) => void;
}

export function PhotoCropModal({
  initialImageUrl,
  initialZoom = 1,
  onCancel,
  onSave,
}: PhotoCropModalProps) {
  const [imageUrl, setImageUrl] = useState(initialImageUrl);
  const [zoom, setZoom] = useState(initialZoom);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setImageUrl(objectUrl);
    setZoom(1);
  };

  const handleSave = () => {
    // If the user kept the default sample crop preview image, use the clean cropped avatar asset
    const savedUrl =
      imageUrl === "/images/crop-preview.png" ? "/images/avatar.png" : imageUrl;
    onSave(savedUrl, zoom);
  };

  return (
    <ModalCard className="max-w-[440px]">
      <div className="text-center mb-5">
        <h1 className="text-[20px] font-bold tracking-[-0.015em] text-[#16151A]">
          Crop your photo
        </h1>
        <p className="mt-1.5 text-[13px] text-[#6B7280] leading-relaxed">
          For best results, use a PNG or JPG image at least 300 &times; 300px.
        </p>
      </div>

      {/* Circular Crop Viewport */}
      <div className="relative mx-auto w-full aspect-square max-w-[348px] rounded-[14px] overflow-hidden bg-[#18181B] select-none">
        <img
          src={imageUrl}
          alt="Uploaded profile preview"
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
          accept="image/png,image/jpeg,image/webp"
          onChange={handleFileChange}
          className="sr-only"
          aria-label="Upload a different photo"
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="absolute top-2.5 right-2.5 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm hover:bg-black/75 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
        >
          Upload file
        </button>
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
