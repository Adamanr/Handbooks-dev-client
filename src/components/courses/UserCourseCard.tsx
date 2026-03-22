import Link from "next/link";

interface UserCourseCardProps {
  title: string;
  progress: number;
  lastLesson: string;
  image: string;
  slug: string;
}

export function UserCourseCard({
  title,
  progress,
  lastLesson,
  image,
  slug,
}: UserCourseCardProps) {
  return (
    <Link
      href={`/courses/${slug}`}
      className="group block card-glass card-hover overflow-hidden"
    >
      {/* Cover + progress overlay */}
      <div className="aspect-video relative overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

        {/* Progress bar */}
        <div className="absolute bottom-4 left-4 right-4">
          <div className="w-full bg-white/20 backdrop-blur-sm rounded-full h-2 mb-2">
            <div
              className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-white text-sm font-medium drop-shadow">
            {progress}% • {lastLesson}
          </p>
        </div>
      </div>

      {/* Info */}
      <div className="p-6">
        <h3 className="text-xl font-semibold text-white group-hover:text-indigo-300 transition-colors mb-2 line-clamp-2">
          {title}
        </h3>
        <p className="text-white/60 text-sm line-clamp-1">
          Последний урок: {lastLesson}
        </p>
      </div>
    </Link>
  );
}
