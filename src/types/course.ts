export type CourseLevel = "beginner" | "intermediate" | "advanced";
export type CourseStatus = "draft" | "published" | "archived";

export interface Course {
  ID: string;
  Slug: string;
  Title: string;
  Subtitle: string | null;
  Description: string | null;
  CoverURL: string | null;
  Status: CourseStatus;
  Price: number;
  Currency: string;
  Level: CourseLevel;
  CreatedAt: string;
  UpdatedAt: string;
  CreatedID: string;
}

export interface UserCourse {
  id: number;
  title: string;
  progress: number;
  lastLesson: string;
  image: string;
  slug: string;
}

export const LEVEL_LABELS: Record<CourseLevel, string> = {
  beginner: "Начинающий",
  intermediate: "Средний",
  advanced: "Продвинутый",
};

export function formatPrice(price: number, currency: string): string {
  return price === 0 ? "Бесплатно" : `${Math.round(price)} ${currency}`;
}
