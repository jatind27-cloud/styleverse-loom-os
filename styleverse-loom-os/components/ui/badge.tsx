import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] transition-colors",
  {
    variants: {
      variant: {
        default: "border-pwc-orange/25 bg-pwc-orangeSoft text-pwc-orangeDark",
        neutral: "border-black/10 bg-pwc-light text-pwc-slate",
        dark: "border-transparent bg-pwc-charcoal text-white",
        success: "border-pwc-teal/25 bg-pwc-teal/10 text-pwc-teal",
        warn: "border-pwc-amber/30 bg-pwc-amber/10 text-[#8a6800]",
        risk: "border-pwc-rose/25 bg-pwc-rose/10 text-pwc-rose",
        outline: "border-black/15 bg-transparent text-pwc-slate",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
