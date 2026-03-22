import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { type Course, LEVEL_LABELS, formatPrice } from "@/types/course";

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <Link
      href={`/courses/${course.Slug}`}
      className="group block card-glass overflow-hidden card-hover"
    >
      {/* Cover */}
      <div className="relative aspect-video overflow-hidden">
        {course.CoverURL ? (
          <img
            src={course.CoverURL}
            alt={course.Title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-indigo-800/50 to-purple-800/50 flex items-center justify-center">
            <span className="text-white/40 text-xl">Нет обложки</span>
          </div>
        )}

        {/* Level badge */}
        <div className="absolute top-3 right-3">
          <Badge variant="glass">{LEVEL_LABELS[course.Level]}</Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-semibold text-white mb-2 line-clamp-2 group-hover:text-indigo-300 transition-colors">
          {course.Title}
        </h3>

        {course.Subtitle && (
          <p className="text-indigo-200/70 text-sm mb-4 line-clamp-2">
            {course.Subtitle}
          </p>
        )}

        <div className="flex items-center justify-between mt-4">
          <span className="text-lg font-bold text-white">
            {formatPrice(course.Price, course.Currency)}
          </span>
          <Badge variant="indigo">Подробнее →</Badge>
        </div>
      </div>
    </Link>
  );
}
