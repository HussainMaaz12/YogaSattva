"use client";

import React, { useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

export interface VideoProps extends React.VideoHTMLAttributes<HTMLVideoElement> {
  lazyLoad?: boolean;
  wrapperClassName?: string;
}

export function Video({
  className,
  wrapperClassName,
  lazyLoad = true,
  src,
  ...props
}: VideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!lazyLoad || !videoRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && videoRef.current) {
            const video = videoRef.current;
            if (video.src !== src) {
              if (typeof src === "string") {
                video.src = src;
              } else {
                video.src = "";
              }
              video.load();
            }
          }
        });
      },
      { rootMargin: "200px" } // Load slightly before coming into view
    );

    observer.observe(videoRef.current);

    return () => {
      observer.disconnect();
    };
  }, [lazyLoad, src]);

  return (
    <div className={cn("relative overflow-hidden w-full", wrapperClassName)}>
      <video
        ref={videoRef}
        src={lazyLoad ? undefined : src}
        className={cn("w-full h-full object-cover", className)}
        playsInline
        muted
        loop
        {...props}
      />
    </div>
  );
}
