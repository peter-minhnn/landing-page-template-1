import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type ButtonHTMLAttributes } from "react";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap uppercase font-bold tracking-[1.5px] select-none disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "border-2 border-on-dark text-on-dark h-12 px-8 text-button hover:bg-on-dark hover:text-canvas transition-colors duration-200",
        outline:
          "border-2 border-on-dark text-on-dark h-12 px-8 text-button hover:bg-on-dark hover:text-canvas transition-colors duration-200",
        icon: "size-12 rounded-full bg-surface-card text-on-dark border-0 [&_svg]:size-5 hover:bg-surface-elevated transition-colors duration-200",
        ghost:
          "text-on-dark hover:bg-surface-card h-12 px-6 text-button transition-colors duration-200",
      },
      size: {
        default: "h-12 px-8 text-[14px]",
        sm: "h-10 px-6 text-[13px]",
        lg: "h-14 px-10 text-[14px]",
        icon: "size-12",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        data-slot="button"
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
export type { ButtonProps };
