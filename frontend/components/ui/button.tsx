import { Spinner } from "@/components/ui/spinner";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "success" | "danger" | "ghost";
  isLoading?: boolean;
};

const variants = {
  primary: "bg-moss text-white hover:bg-moss/90",
  secondary: "border border-line bg-white text-ink hover:bg-paper",
  success: "bg-moss text-white hover:bg-moss/90",
  danger: "bg-terracotta text-white hover:bg-terracotta/90",
  ghost: "text-ink hover:bg-paper"
};

export function Button({
  children,
  className = "",
  variant = "primary",
  isLoading = false,
  disabled,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`focus-ring inline-flex h-10 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      disabled={disabled || isLoading}
      aria-busy={isLoading}
      {...props}
    >
      {isLoading ? <Spinner className="h-4 w-4" /> : null}
      {children}
    </button>
  );
}
