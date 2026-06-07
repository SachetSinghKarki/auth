"use client";

import { OurFileRouter } from "@/app/api/uploadthing/core";
import { Button } from "@/components/ui/button";
import { UploadDropzone } from "@/lib/uploadthing";
import { Trash } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

interface ImageUploadProps {
  defaultURL?: string;
  onChange?: (url: string) => void;
  endpoint: keyof OurFileRouter;
}

export default function ImageUpload({
  defaultURL,
  onChange,
  endpoint,
}: ImageUploadProps) {
  const [value, setValue] = useState<string | null>(defaultURL || null);
  const [showDropzone, setShowDropzone] = useState<boolean>(!defaultURL);

  const handleChangeImage = (url: string) => {
    setValue(url);
    onChange?.(url);
  };

  const handleRemoveImage = () => {
    setValue(null);
    setShowDropzone(true);
    onChange?.("");
  };

  if (!showDropzone && value) {
    return (
      <div className="rounded-[1.5rem] border border-border/70 bg-background/80 p-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative size-28 overflow-hidden rounded-[1.5rem] shadow-lg ring-1 ring-black/5">
            <Image
              src={value}
              alt="Preview"
              className="object-cover"
              fill
              sizes="112px"
            />
          </div>
          <div className="space-y-3">
            <div className="space-y-1">
              <p className="text-sm font-medium text-foreground">
                Profile photo ready
              </p>
              <p className="text-sm text-muted-foreground">
                Use a clear square image so your profile looks sharp across the
                app.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant="outline"
                className="h-9 rounded-full px-4"
                onClick={() => setShowDropzone(true)}
              >
                Change photo
              </Button>
              <Button
                type="button"
                variant="ghost"
                className="h-9 rounded-full px-4 text-rose-600 hover:text-rose-700"
                onClick={handleRemoveImage}
              >
                <Trash className="size-4" />
                Remove
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      <UploadDropzone
        endpoint={endpoint}
        content={{
          label: value
            ? "Drop or click to replace your photo"
            : "Drop or click to upload your profile photo",
        }}
        appearance={{
          container:
            "rounded-[1.5rem] border border-dashed border-border/70 bg-background/70 p-6",
          button: "!h-10 !rounded-full !bg-black !px-4 !text-sm",
        }}
        onClientUploadComplete={(res) => {
          const url = res?.[0].url;

          if (url) {
            setShowDropzone(false);
            handleChangeImage(url);
          }
        }}
      />
    </div>
  );
}
