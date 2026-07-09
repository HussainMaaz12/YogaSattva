import React from "react";
import { cn } from "@/lib/utils";

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  spacing?: "sm" | "md" | "lg" | "none";
  background?: "primary" | "secondary" | "dark" | "transparent";
}

export const Section = React.forwardRef<HTMLElement, SectionProps>(
  ({ className, spacing = "lg", background = "transparent", children, ...props }, ref) => {
    return (
      <section
        ref={ref}
        className={cn(
          "w-full relative scroll-mt-20 md:scroll-mt-24",
          {
            "py-16 md:py-24": spacing === "sm",
            "py-24 md:py-32": spacing === "md",
            "py-32 md:py-40": spacing === "lg",
            "py-0": spacing === "none",
            
            "bg-bg-primary": background === "primary",
            "bg-bg-secondary": background === "secondary",
            "bg-bg-dark text-white": background === "dark",
            "bg-transparent": background === "transparent",
          },
          className
        )}
        {...props}
      >
        {children}
      </section>
    );
  }
);
Section.displayName = "Section";
