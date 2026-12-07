import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#123B40] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-[#123B40] text-white hover:bg-[#0D2D31] shadow-sm",
        secondary: "bg-[#E9F2EF] text-[#123B40] hover:bg-[#D8E8E2]",
        gold: "bg-[#C6A77A] text-[#123B40] font-semibold hover:bg-[#B89767] shadow-sm",
        outline:
          "border border-[#123B40]/25 bg-white text-[#123B40] hover:bg-[#E9F2EF]/60 hover:border-[#123B40]",
        outlineLight:
          "border border-white/40 bg-transparent text-white hover:bg-white/10",
        ghost: "text-[#123B40] hover:bg-[#E9F2EF]",
        link: "text-[#123B40] underline-offset-4 hover:underline p-0 h-auto",
      },
      size: {
        default: "h-11 px-5 py-2.5",
        sm: "h-9 px-3.5 text-xs",
        lg: "h-12 px-7 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
