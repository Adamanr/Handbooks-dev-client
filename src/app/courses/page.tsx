import PageBackground from "@/components/layout/PageBackground";
import AppShell from "@/components/layout/AppShell";
import { CourseCard } from "@/components/courses/CourseCard";
import { type Course } from "@/types/course";
import { API_BASE } from "@/lib/api";
import { getUser, getToken } from "@/lib/getUser";
import Link from "next/link";

export const metadata = {
  title: "Все курсы | Handbooks",
  description: "Каталог всех доступных курсов на платформе Handbooks",
};

async function fetchCourses(token: string): Promise<Course[]> {
  try {
    const res = await fetch(`${API_BASE}/courses`, {
      headers: {
        Accept: "application/json",
        Authorization: token,
      },
      next: { revalidate: 300 },
    });

    if (!res.ok) return [];

    const json = await res.json();
    return json?.data?.courses ?? [];
  } catch {
    return [];
  }
}

export default async function CoursesPage() {
  const [user, token] = await Promise.all([getUser(), getToken()]);
  const courses = await fetchCourses(token);

  return (
    <div className="relative min-h-screen overflow-hidden">
      <PageBackground />

      <AppShell user={user}>
        <div className="max-w-7xl mx-auto">
          {/* Page header */}
          <div className="mb-10">
            <div className="flex items-start justify-between flex-wrap gap-4">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
                  Все курсы
                </h1>
                <p className="text-indigo-200/80 text-lg">
                  Откройте для себя новые знания
                  {courses.length > 0 && (
                    <span className="ml-2 text-indigo-300">
                      • {courses.length} доступно
                    </span>
                  )}
                </p>
              </div>

              <Link
                href="/courses/create"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-indigo-500/30 transition-all duration-200 hover:scale-[1.02] flex-shrink-0"
              >
                + Создать курс
              </Link>
            </div>
          </div>

          {/* Courses grid */}
          {courses.length === 0 ? (
            <div className="text-center py-24">
              <p className="text-indigo-200/60 text-xl mb-2">Пока курсов нет</p>
              <p className="text-indigo-200/40 text-base">
                Скоро здесь появятся новые курсы
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {courses.map((course) => (
                <CourseCard key={course.ID} course={course} />
              ))}
            </div>
          )}
        </div>
      </AppShell>
    </div>
  );
}
