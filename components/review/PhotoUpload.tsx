"use client";

import { CameraIcon, XIcon } from "@/components/ui/Icon";
import { useRef, useState } from "react";

export interface LocalPhoto {
  id: string;
  file: File;
  preview: string;
}

export function PhotoUpload({
  photos,
  onChange,
  max = 5,
}: {
  photos: LocalPhoto[];
  onChange: (xs: LocalPhoto[]) => void;
  max?: number;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);

  async function handleFiles(files: FileList | null) {
    if (!files) return;
    setBusy(true);
    const list = Array.from(files).slice(0, max - photos.length);
    const processed: LocalPhoto[] = [];
    for (const file of list) {
      const resized = await resizeImage(file, 1200);
      processed.push({
        id: crypto.randomUUID(),
        file: resized,
        preview: URL.createObjectURL(resized),
      });
    }
    onChange([...photos, ...processed]);
    setBusy(false);
  }

  function remove(id: string) {
    onChange(photos.filter((p) => p.id !== id));
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-2">
        {photos.map((p) => (
          <div key={p.id} className="relative w-20 h-20 rounded-xl overflow-hidden bg-border">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.preview} alt="preview" className="w-full h-full object-cover" />
            <button
              type="button"
              onClick={() => remove(p.id)}
              className="absolute top-1 right-1 bg-ink/70 text-white rounded-full w-5 h-5 flex items-center justify-center"
            >
              <XIcon size={12} />
            </button>
          </div>
        ))}
        {photos.length < max && (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={busy}
            className="w-20 h-20 rounded-xl border-2 border-dashed border-border flex items-center justify-center text-muted hover:border-coral hover:text-coral transition-colors"
            aria-label="Add photo"
          >
            <CameraIcon size={22} />
          </button>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={(e) => handleFiles(e.target.files)}
      />
    </div>
  );
}

async function resizeImage(file: File, maxW: number): Promise<File> {
  const img = await fileToImage(file);
  if (img.width <= maxW) return file;
  const scale = maxW / img.width;
  const canvas = document.createElement("canvas");
  canvas.width = maxW;
  canvas.height = Math.round(img.height * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) return file;
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) return resolve(file);
        resolve(new File([blob], file.name.replace(/\.[^.]+$/, "") + ".jpg", { type: "image/jpeg" }));
      },
      "image/jpeg",
      0.85
    );
  });
}

function fileToImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = url;
  });
}
