import PageBackground from "@/components/layout/PageBackground";
import AppShell from "@/components/layout/AppShell";
import { UserCourseCard } from "@/components/courses/UserCourseCard";
import { getUser } from "@/lib/getUser";
import type { UserCourse } from "@/types/course";

// Mock data — replace with real API call when backend supports user enrollments
const MOCK_COURSES: UserCourse[] = [
  {
    id: 1,
    title: "React & TypeScript Deep Dive",
    progress: 68,
    lastLesson: "Хуки + Context API",
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop&q=80",
    slug: "react-ts-deep",
  },
  {
    id: 2,
    title: "Next.js 15 — Полный стек 2026",
    progress: 23,
    lastLesson: "Server Actions & Route Handlers",
    image:
      "https://images.unsplash.com/photo-1555066931-bf19c9d7c6f4?w=800&auto=format&fit=crop&q=80",
    slug: "nextjs-15-full",
  },
  {
    id: 3,
    title: "Go — от новичка до продакшена",
    progress: 92,
    lastLesson: "gRPC + микросервисы",
    image:
      "https://images.unsplash.com/photo-1555066931-bf19c9d7c6f4?w=800&auto=format&fit=crop&q=80",
    slug: "go-production",
  },
];

export default async function DashboardPage() {
  const user = await getUser();

  return (
    <div className="relative min-h-screen overflow-hidden">
      <PageBackground />

      <AppShell user={user}>
        <div className="max-w-7xl mx-auto">
          {/* Greeting */}
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
              Добро пожаловать,{" "}
              <span className="gradient-text">{user?.FullName ?? "Гость"}</span>
            </h1>
            <p className="text-indigo-200/80 text-lg">
              Продолжайте обучение или откройте что-то новое
            </p>
          </div>

          {/* Courses grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MOCK_COURSES.map((course) => (
              <UserCourseCard key={course.id} {...course} />
            ))}
          </div>
        </div>
      </AppShell>
    </div>
  );
}
