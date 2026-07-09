import React from "react";
import { cn } from "@/lib/utils";

export interface DividerProps extends React.HTMLAttributes<HTMLHRElement> {
  orientation?: "horizontal" | "vertical";
  thickness?: "hairline" | "thin" | "thick";
}

export function Divider({
  className,
  orientation = "horizontal",
  thickness = "hairline",
  ...props
}: DividerProps) {
  return (
    <hr
      className={cn(
        "border-0",
        {
          "w-full": orientation === "horizontal",
          "h-full inline-block align-middle": orientation === "vertical",
          
          "bg-border-hairline": thickness === "hairline",
          "bg-border": thickness === "thin",
          "bg-accent": thickness === "thick",

          "h-[1px]": orientation === "horizontal" && thickness === "hairline",
          "h-[2px]": orientation === "horizontal" && thickness === "thin",
          "h-[4px]": orientation === "horizontal" && thickness === "thick",
          
          "w-[1px]": orientation === "vertical" && thickness === "hairline",
          "w-[2px]": orientation === "vertical" && thickness === "thin",
          "w-[4px]": orientation === "vertical" && thickness === "thick",
        },
        className
      )}
      {...props}
    />
  );
}
