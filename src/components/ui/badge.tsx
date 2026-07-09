import React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "outline" | "accent" | "dark";
  size?: "sm" | "md";
}

export function Badge({
  className,
  variant = "default",
  size = "md",
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-full font-semibold uppercase tracking-widest",
        {
          "px-2 py-0.5 text-[10px]": size === "sm",
          "px-3 py-1 text-[11px]": size === "md",

          "bg-bg-secondary text-text-primary": variant === "default",
          "border border-border text-text-primary": variant === "outline",
          "bg-accent/20 text-accent border border-accent/50 backdrop-blur-sm": variant === "accent",
          "bg-bg-dark text-white": variant === "dark",
        },
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
