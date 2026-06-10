type CardProps = {
  children: React.ReactNode;
  className?: string;
  padding?: "sm" | "md" | "lg";
};

const paddingStyles = {
  sm: "p-4",
  md: "p-5",
  lg: "p-6"
};

export function Card({ children, className = "", padding = "md" }: CardProps) {
  return (
    <section className={`dashboard-card ${paddingStyles[padding]} ${className}`}>
      {children}
    </section>
  );
}
