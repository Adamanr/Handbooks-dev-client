import Link from "next/link";
import { BookOpen } from "lucide-react";

type LogoSize = "sm" | "md" | "lg";

interface SizeConfig {
  wrap: string;
  icon: string;
  text: string;
}

const SIZE_MAP: Record<LogoSize, SizeConfig> = {
  sm: { wrap: "w-8 h-8 rounded-xl", icon: "w-4 h-4", text: "text-xl" },
  md: { wrap: "w-10 h-10 rounded-xl", icon: "w-6 h-6", text: "text-2xl" },
  lg: { wrap: "w-12 h-12 rounded-2xl", icon: "w-7 h-7", text: "text-3xl" },
};

interface LogoProps {
  size?: LogoSize;
  href?: string;
}

export function Logo({ size = "md", href = "/" }: LogoProps) {
  const s = SIZE_MAP[size];

  return (
    <Link href={href} className="flex items-center gap-3">
      <div
        className={`${s.wrap} bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg flex-shrink-0`}
      >
        <BookOpen className={`${s.icon} text-white`} />
      </div>
      <span className={`${s.text} font-bold text-white tracking-tight`}>
        Handbooks
      </span>
    </Link>
  );
}
