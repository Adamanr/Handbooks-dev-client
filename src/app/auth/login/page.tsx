"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import PageBackground from "@/components/layout/PageBackground";
import { Logo } from "@/components/ui/Logo";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { createSession } from "@/lib/session";
import { API_BASE } from "@/lib/api";

// ─── Types ────────────────────────────────────────────────────────────────────

type LoginResponse = {
  data: {
    auth: {
      access_token: string;
      expires_in: number;
    };
  };
};

// ─── API call ─────────────────────────────────────────────────────────────────

async function loginUser({
  email,
  password,
}: {
  email: string;
  password: string;
}): Promise<LoginResponse> {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error ?? "Ошибка входа");
  }

  return data as LoginResponse;
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const router = useRouter();

  const { mutate, isPending } = useMutation({
    mutationFn: loginUser,
    onSuccess: async ({ data }) => {
      await createSession(data.auth.access_token, data.auth.expires_in);
      router.push("/home");
    },
    onError: (e) => {
      setServerError(e instanceof Error ? e.message : "Что-то пошло не так");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);
    mutate({ email, password });
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 overflow-hidden">
      <PageBackground />

      <div className="relative z-10 w-full max-w-md">
        <div className="card-glass p-10">
          {/* Logo + subtitle */}
          <div className="flex flex-col items-center mb-8">
            <Logo size="lg" href="/" />
            <p className="text-indigo-200/80 mt-3 text-sm">
              Войдите в свой аккаунт
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              id="email"
              label="Email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
              disabled={isPending}
            />

            <Input
              id="password"
              label="Пароль"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
              disabled={isPending}
              rightElement={
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="text-white/50 hover:text-white transition-colors"
                  aria-label={
                    showPassword ? "Скрыть пароль" : "Показать пароль"
                  }
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              }
            />

            {/* Server error */}
            {serverError && (
              <div className="px-4 py-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm">
                {serverError}
              </div>
            )}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              loading={isPending}
            >
              {isPending ? "Вход..." : "Войти"}
            </Button>
          </form>

          {/* Footer link */}
          <p className="text-center text-white/50 mt-6 text-sm">
            Нет аккаунта?{" "}
            <Link
              href="/auth/register"
              className="text-indigo-300 hover:text-indigo-200 font-medium transition-colors"
            >
              Зарегистрироваться
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
