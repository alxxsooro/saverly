import {
  type ButtonHTMLAttributes,
  forwardRef,
  cloneElement,
  isValidElement,
  type ReactElement,
} from "react";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "outline";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  asChild?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "btn-shopify focus-visible:ring-[#96bf48] focus-visible:ring-offset-black",
  secondary:
    "bg-white text-black hover:bg-white/90 focus-visible:ring-white/60 focus-visible:ring-offset-black",
  ghost:
    "text-white/80 hover:bg-white/10 hover:text-white focus-visible:ring-white/40 focus-visible:ring-offset-black",
  outline:
    "border border-neutral-700 bg-transparent text-white hover:border-[#96bf48]/60 hover:bg-[#96bf48]/10 focus-visible:ring-[#96bf48] focus-visible:ring-offset-black",
};

const sizeStyles = {
  sm: "h-9 px-3 text-sm rounded-lg",
  md: "h-11 px-5 text-sm rounded-xl",
  lg: "h-12 px-6 text-base rounded-xl",
};

const baseStyles =
  "inline-flex items-center justify-center font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-60";

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      className = "",
      disabled,
      children,
      asChild,
      ...props
    },
    ref
  ) => {
    const combinedClassName = [
      baseStyles,
      variantStyles[variant],
      sizeStyles[size],
      className,
    ].join(" ");

    if (asChild && isValidElement(children)) {
      const { type: _type, ...restProps } = props;
      return cloneElement(children as ReactElement<{ className?: string }>, {
        className: [combinedClassName, (children as ReactElement<{ className?: string }>).props?.className].filter(Boolean).join(" "),
        ...restProps,
      });
    }

    return (
      <button
        ref={ref}
        type="button"
        disabled={disabled}
        className={combinedClassName}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
