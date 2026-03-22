export type BadgeVariant =
  | "indigo"
  | "purple"
  | "glass"
  | "green"
  | "yellow"
  | "red";

const variantStyles: Record<BadgeVariant, string> = {
  indigo: "bg-indigo-600/30 text-indigo-300 border-indigo-500/30",
  purple: "bg-purple-600/30 text-purple-300 border-purple-500/30",
  glass: "bg-black/40 backdrop-blur-md text-white border-white/20",
  green: "bg-green-600/30 text-green-300 border-green-500/30",
  yellow: "bg-yellow-600/30 text-yellow-300 border-yellow-500/30",
  red: "bg-red-600/30 text-red-300 border-red-500/30",
};

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

export function Badge({
  variant = "glass",
  children,
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
