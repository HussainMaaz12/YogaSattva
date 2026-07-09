import React from "react";
import { cn } from "@/lib/utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "elevated" | "interactive";
}

export function Card({
  className,
  variant = "default",
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-bg-primary border border-border overflow-hidden",
        {
          "shadow-subtle": variant === "default",
          "shadow-elevated": variant === "elevated",
          "shadow-subtle hover:shadow-elevated transition-shadow duration-300 cursor-pointer": variant === "interactive",
        },
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("p-6 md:p-8", className)} {...props} />;
}
