import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-sm text-xs font-semibold uppercase tracking-[0.15em] whitespace-nowrap transition-all duration-500 ease-smooth outline-none focus-visible:ring-[1px] focus-visible:ring-accent disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-text-primary text-white hover:bg-text-secondary border border-transparent",
        destructive: "bg-destructive text-white hover:bg-destructive/90",
        outline: "border border-border/60 bg-transparent hover:bg-bg-secondary hover:border-border text-text-primary",
        secondary: "bg-bg-secondary text-text-primary hover:bg-border/40 border border-transparent",
        ghost: "hover:bg-bg-secondary text-text-primary",
        link: "text-text-primary underline-offset-[6px] hover:underline",
      },
      size: {
        default: "h-12 px-8 py-3",
        sm: "h-10 px-6 py-2 text-[10px]",
        lg: "h-14 px-10 py-4 text-sm",
        icon: "size-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
