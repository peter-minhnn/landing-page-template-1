import { cn } from "@/lib/utils";
import { forwardRef, type InputHTMLAttributes } from "react";

type TextInputProps = InputHTMLAttributes<HTMLInputElement>;

const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  ({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          "h-12 px-4 bg-surface-card text-on-dark text-body-md",
          "border border-hairline outline-none",
          "transition-colors duration-200",
          "focus:border-on-dark",
          "placeholder:text-muted",
          className,
        )}
        {...props}
      />
    );
  },
);
TextInput.displayName = "TextInput";

export { TextInput };
export type { TextInputProps };
