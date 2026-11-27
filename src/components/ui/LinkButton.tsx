import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "text";

interface LinkButtonProps extends Omit<
  ComponentProps<typeof Link>,
  "className"
> {
  variant?: Variant;
  icon?: ReactNode;
  className?: string;
}

const variants: Record<Variant, string> = {
  primary:
    "h-12 rounded-md bg-button px-6 font-medium text-on-button shadow-[0_8px_24px_-12px_rgb(37_99_235/0.6)] hover:bg-button-hover",
  text: "font-medium text-accent-text underline-offset-4 hover:underline",
};

/** A link styled as a button. Use for navigation, never for actions. */
export function LinkButton({
  variant = "primary",
  icon,
  className = "",
  children,
  ...props
}: LinkButtonProps) {
  return (
    <Link
      {...props}
      className={`group inline-flex items-center gap-2 transition-colors duration-(--duration-fast) ${variants[variant]} ${className}`}
    >
      {children}
      {icon ? (
        <span
          aria-hidden="true"
          className="transition-transform duration-(--duration-base) ease-(--ease-out-soft) group-hover:translate-x-0.5"
        >
          {icon}
        </span>
      ) : null}
    </Link>
  );
}
