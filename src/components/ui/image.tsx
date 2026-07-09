import React from "react";
import NextImage, { ImageProps as NextImageProps } from "next/image";
import { cn } from "@/lib/utils";

export interface ImageProps extends NextImageProps {
  wrapperClassName?: string;
  aspectRatio?: "square" | "video" | "portrait" | "landscape" | "auto";
}

export function Image({
  className,
  wrapperClassName,
  aspectRatio = "auto",
  alt,
  ...props
}: ImageProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden w-full",
        {
          "aspect-square": aspectRatio === "square",
          "aspect-video": aspectRatio === "video",
          "aspect-[3/4]": aspectRatio === "portrait",
          "aspect-[4/3]": aspectRatio === "landscape",
        },
        wrapperClassName
      )}
    >
      <NextImage
        alt={alt}
        className={cn(
          "object-cover transition-all duration-700 ease-in-out",
          className
        )}
        fill={aspectRatio !== "auto"}
        {...props}
      />
    </div>
  );
}
