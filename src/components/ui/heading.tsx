import React from "react";
import { cn } from "@/lib/utils";

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  as?: React.ElementType;
}

export function Heading({
  className,
  level = 2,
  as,
  children,
  ...props
}: HeadingProps) {
  const Component = as || (`h${level}` as React.ElementType);

  return (
    <Component
      className={cn(
        "font-display font-normal text-text-primary",
        {
          "text-5xl md:text-7xl lg:text-[80px] leading-[1.1]": level === 1,
          "text-4xl md:text-5xl lg:text-6xl leading-tight": level === 2,
          "text-3xl md:text-4xl leading-snug": level === 3,
          "text-2xl md:text-3xl leading-snug": level === 4,
          "text-xl md:text-2xl font-body": level === 5,
          "text-lg font-body uppercase tracking-widest": level === 6,
        },
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
