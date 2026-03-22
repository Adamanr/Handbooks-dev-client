import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { LinkButton } from "@/components/ui/Button";

export default function LandingHeader() {
  return (
    <header className="relative z-10 px-6 py-8 md:px-12 lg:px-20 flex items-center justify-between">
      <Logo size="lg" />

      {/* Desktop nav */}
      <div className="hidden md:flex items-center gap-10">
        <nav className="flex gap-8">
          <a
            href="#features"
            className="text-white/80 hover:text-white transition-colors"
          >
            Возможности
          </a>
          <a
            href="#courses"
            className="text-white/80 hover:text-white transition-colors"
          >
            Курсы
          </a>
          <a
            href="#about"
            className="text-white/80 hover:text-white transition-colors"
          >
            О нас
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <LinkButton href="/auth/login" variant="secondary" size="sm">
            Войти
          </LinkButton>
          <LinkButton href="/auth/register" variant="primary" size="sm">
            Начать бесплатно
          </LinkButton>
        </div>
      </div>

      {/* Mobile menu button (visual only — state lives higher if needed) */}
      <button className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors">
        <svg
          className="w-7 h-7"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>
    </header>
  );
}
