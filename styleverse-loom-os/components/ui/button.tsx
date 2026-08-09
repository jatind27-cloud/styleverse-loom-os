"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-[13px] font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pwc-orange/40 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-pwc-orange text-white shadow-sm hover:bg-pwc-orangeDark active:scale-[0.985]",
        dark: "bg-pwc-charcoal text-white shadow-sm hover:bg-black active:scale-[0.985]",
        outline:
          "border border-black/10 bg-white text-pwc-charcoal hover:border-pwc-orange/50 hover:bg-pwc-orangeSoft/50",
        ghost: "text-pwc-slate hover:bg-black/[0.04] hover:text-pwc-charcoal",
        subtle: "bg-pwc-light text-pwc-charcoal hover:bg-black/[0.07]",
      },
      size: {
        default: "h-9 px-4",
        sm: "h-8 px-3 text-[12px]",
        lg: "h-11 px-6 text-[14px]",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button ref={ref} className={cn(buttonVariants({ variant, size, className }))} {...props} />
  )
);
Button.displayName = "Button";

export { Button, buttonVariants };
