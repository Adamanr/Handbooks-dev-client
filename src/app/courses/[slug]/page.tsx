import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BookOpen,
  ArrowLeft,
  PlayCircle,
  Clock,
  Users,
  Star,
} from "lucide-react";
import PageBackground from "@/components/layout/PageBackground";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { type Course, LEVEL_LABELS, formatPrice } from "@/types/course";
import { API_BASE } from "@/lib/api";
import { getToken } from "@/lib/getUser";

// ─── Data fetching ────────────────────────────────────────────────────────────

async function fetchCourse(slug: string, token: string): Promise<Course> {
  const res = await fetch(`${API_BASE}/courses/${slug}`, {
    headers: {
      Accept: "application/json",
      Authorization: token,
    },
    next: { revalidate: 60 },
  });

  if (res.status === 404) notFound();

  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }

  const json = await res.json();

  // API may return the course under data.course (nested) or directly under data (flat)
  const course = json?.data?.course ?? json?.data ?? null;

  if (!course) {
    console.error(
      "[fetchCourse] unexpected response shape for slug:",
      slug,
      JSON.stringify(json),
    );
    notFound();
  }

  return course as Course;
}

// ─── Page ─────────────────────────────────────────────────────────────────────

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: `Курс: ${slug.replace(/-/g, " ")} | Handbooks`,
    description: "Погрузитесь в увлекательное обучение на платформе Handbooks",
  };
}

export default async function CourseDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const token = await getToken();

  let course: Course;

  try {
    course = await fetchCourse(slug, token);
  } catch (err) {
    console.error("Fetch course error:", err);
    return (
      <div className="relative min-h-screen overflow-hidden">
        <PageBackground />
        <div className="relative z-10 flex items-center justify-center min-h-screen px-6">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-white mb-4">
              Ошибка загрузки
            </h1>
            <p className="text-indigo-200/80 mb-8 text-lg">
              Не удалось загрузить курс. Попробуйте позже.
            </p>
            <Link
              href="/courses"
              className="text-indigo-300 hover:text-indigo-200 underline transition-colors"
            >
              ← Вернуться к списку курсов
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      <PageBackground />

      <div className="relative z-10">
        {/* ── Hero ── */}
        <div className="relative h-[60vh] min-h-[500px] flex items-end">
          {course.CoverURL ? (
            <>
              <img
                src={course.CoverURL}
                alt={course.Title}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-indigo-950/90 via-indigo-950/50 to-transparent" />
            </>
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-800 to-purple-800 flex items-center justify-center">
              <BookOpen className="w-32 h-32 text-white/20" />
            </div>
          )}

          {/* ── Overlay navigation bar ── */}
          <div className="absolute top-0 inset-x-0 z-20 px-6 py-5 flex items-center justify-between bg-gradient-to-b from-black/50 to-transparent">
            <Link
              href="/courses"
              className="flex items-center gap-2 text-white/80 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm font-medium">Все курсы</span>
            </Link>
            <Logo size="sm" href="/" />
          </div>

          <div className="relative container mx-auto px-6 pb-16 md:pb-24">
            <div className="max-w-4xl">
              {/* Meta badges */}
              <div className="flex flex-wrap gap-2 mb-6">
                <Badge variant="glass">{LEVEL_LABELS[course.Level]}</Badge>
                <Badge variant="glass">
                  {formatPrice(course.Price, course.Currency)}
                </Badge>
              </div>

              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg leading-tight">
                {course.Title}
              </h1>

              {course.Subtitle && (
                <p className="text-xl md:text-2xl text-indigo-200/90 mb-8">
                  {course.Subtitle}
                </p>
              )}

              {/* Stats */}
              <div className="flex flex-wrap gap-6 text-indigo-200/80">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  <span>12 часов</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  <span>1 240 студентов</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  <span>4.8 (320 отзывов)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Content ── */}
        <div className="container mx-auto px-6 py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Main column */}
            <div className="lg:col-span-2 space-y-8">
              {/* About */}
              <section className="card-glass p-8 md:p-10">
                <h2 className="text-3xl font-bold text-white mb-6">О курсе</h2>
                <div
                  className="prose prose-invert prose-indigo max-w-none text-indigo-200/80 leading-relaxed"
                  dangerouslySetInnerHTML={{
                    __html:
                      course.Description?.replace(/\n/g, "<br>") ??
                      "<p>Подробное описание курса скоро появится...</p>",
                  }}
                />
              </section>

              {/* What you'll learn */}
              <section className="card-glass p-8 md:p-10">
                <h2 className="text-3xl font-bold text-white mb-6">
                  Что вы узнаете
                </h2>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3 text-indigo-200/80">
                    <PlayCircle className="w-6 h-6 text-indigo-400 mt-0.5 flex-shrink-0" />
                    <span>
                      Основы и продвинутые техники работы с материалом
                    </span>
                  </li>
                  <li className="flex items-start gap-3 text-indigo-200/80">
                    <PlayCircle className="w-6 h-6 text-indigo-400 mt-0.5 flex-shrink-0" />
                    <span>Практические проекты для портфолио</span>
                  </li>
                  <li className="flex items-start gap-3 text-indigo-200/80">
                    <PlayCircle className="w-6 h-6 text-indigo-400 mt-0.5 flex-shrink-0" />
                    <span>Лучшие практики и паттерны из реальных проектов</span>
                  </li>
                </ul>
              </section>
            </div>

            {/* Sidebar */}
            <aside className="lg:sticky lg:top-8 h-fit space-y-4">
              <div className="card-glass p-8 shadow-2xl">
                {/* Price */}
                <div className="text-center mb-6">
                  <div className="text-5xl font-bold text-white mb-2">
                    {formatPrice(course.Price, course.Currency)}
                  </div>
                  <p className="text-indigo-300 text-sm">Пожизненный доступ</p>
                </div>

                {/* CTA */}
                <Button variant="primary" size="lg" className="w-full mb-6">
                  Записаться на курс
                </Button>

                <div className="text-center space-y-1 text-sm text-indigo-200/60">
                  <p>Гарантия возврата денег — 30 дней</p>
                  <p>Поддержка 24/7</p>
                </div>
              </div>

              {/* Back link */}
              <Link
                href="/courses"
                className="flex items-center justify-center gap-2 text-indigo-300 hover:text-indigo-200 transition-colors py-4"
              >
                <ArrowLeft className="w-4 h-4" />
                Назад ко всем курсам
              </Link>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}
