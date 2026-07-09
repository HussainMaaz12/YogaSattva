import React from "react";
import { cn } from "@/lib/utils";

export interface TextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  variant?: "default" | "muted" | "lead" | "caption" | "overline";
  as?: React.ElementType;
}

export function Text({
  className,
  variant = "default",
  as,
  children,
  ...props
}: TextProps) {
  const Component = as || (variant === "caption" || variant === "overline" ? "span" : "p");

  return (
    <Component
      className={cn(
        "font-body",
        {
          "text-base md:text-lg text-text-primary leading-relaxed": variant === "default",
          "text-base md:text-lg text-text-secondary leading-relaxed": variant === "muted",
          "text-xl md:text-2xl text-text-secondary leading-loose": variant === "lead",
          "text-sm text-text-secondary": variant === "caption",
          "text-[11px] md:text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold text-accent": variant === "overline",
        },
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
