import React from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import type { Journey } from "@/constants/journeys";

interface MediaPreviewProps {
  journey: Journey;
}

export function MediaPreview({ journey }: MediaPreviewProps) {
  return (
    <div className="relative w-full h-[300px] md:h-[400px] overflow-hidden rounded-t-sm group cursor-pointer">
      {/* Background Image with Ken Burns hover effect */}
      <Image
        src={journey.featuredImage}
        alt={journey.featuredProgram}
        fill
        sizes="(max-width: 1024px) 100vw, 66vw"
        className="object-cover transition-transform duration-[2000ms] group-hover:scale-105"
      />
      
      {/* Video Preview (Fades in on hover) */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-1000 group-hover:opacity-100 pointer-events-none"
      >
        <source src="/videos/journey-preview.mp4" type="video/mp4" />
      </video>

      {/* Dark overlay for contrast */}
      <div className="absolute inset-0 bg-black/20 transition-colors duration-700 group-hover:bg-black/40 pointer-events-none" />

      {/* Center Play Button */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 text-white transition-all duration-700 ease-smooth group-hover:scale-110 group-hover:bg-white/30 group-hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]">
          <Play className="w-6 h-6 ml-1 opacity-90 transition-transform duration-700 group-hover:scale-110" />
        </div>
      </div>
      
      {/* Optional: Add duration badge on the image */}
      <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-md text-white text-[10px] font-semibold tracking-wider uppercase px-3 py-1 rounded-sm transition-opacity duration-500 group-hover:opacity-0">
        Preview
      </div>
    </div>
  );
}
