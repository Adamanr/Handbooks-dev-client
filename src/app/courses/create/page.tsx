"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Upload, X, Save, BookOpen, RefreshCw } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import PageBackground from "@/components/layout/PageBackground";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { createCourse } from "./actions";

// ─── Slug generation ──────────────────────────────────────────────────────────

const TRANSLIT: Record<string, string> = {
  а: "a",
  б: "b",
  в: "v",
  г: "g",
  д: "d",
  е: "e",
  ё: "yo",
  ж: "zh",
  з: "z",
  и: "i",
  й: "j",
  к: "k",
  л: "l",
  м: "m",
  н: "n",
  о: "o",
  п: "p",
  р: "r",
  с: "s",
  т: "t",
  у: "u",
  ф: "f",
  х: "kh",
  ц: "ts",
  ч: "ch",
  ш: "sh",
  щ: "shch",
  ъ: "",
  ы: "y",
  ь: "",
  э: "e",
  ю: "yu",
  я: "ya",
};

function toSlug(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .split("")
    .map((c) => TRANSLIT[c] ?? c)
    .join("")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

// ─── Form state ───────────────────────────────────────────────────────────────

interface FormData {
  title: string;
  subtitle: string;
  slug: string;
  level: string;
  price: number;
  currency: string;
  description: string;
  coverPreview: string | null;
  coverFile: File | null;
}

const INITIAL_FORM: FormData = {
  title: "",
  subtitle: "",
  slug: "",
  level: "beginner",
  price: 0,
  currency: "EUR",
  description: "",
  coverPreview: null,
  coverFile: null,
};

// ─── Shared styles ────────────────────────────────────────────────────────────

const selectClass =
  "w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-400/50 transition-all";

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function CreateCoursePage() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM);
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);

  /** Switch steps and always clear any lingering error message */
  function goToStep(n: 1 | 2) {
    setStep(n);
    setServerError(null);
  }
  const fileInputRef = useRef<HTMLInputElement>(null);

  // ── Handlers ─────────────────────────────────────────────────────────────────

  /** Generic handler for all fields except title and slug */
  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  /** Title change — also auto-updates slug unless user edited it manually */
  function handleTitleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const title = e.target.value;
    setFormData((prev) => ({
      ...prev,
      title,
      slug: slugManuallyEdited ? prev.slug : toSlug(title),
    }));
  }

  /** Slug change — user is taking manual control */
  function handleSlugChange(e: React.ChangeEvent<HTMLInputElement>) {
    setSlugManuallyEdited(true);
    setFormData((prev) => ({ ...prev, slug: e.target.value }));
  }

  /** Reset slug back to auto-generated value */
  function resetSlug() {
    setSlugManuallyEdited(false);
    setFormData((prev) => ({ ...prev, slug: toSlug(prev.title) }));
  }

  function handleCoverChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setFormData((prev) => ({ ...prev, coverFile: file }));
    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData((prev) => ({
        ...prev,
        coverPreview: reader.result as string,
      }));
    };
    reader.readAsDataURL(file);
  }

  function removeCover(e: React.MouseEvent) {
    e.stopPropagation();
    setFormData((prev) => ({ ...prev, coverPreview: null, coverFile: null }));
  }

  function validate(): string | null {
    if (!formData.title.trim()) return "Название курса обязательно";
    if (!formData.slug.trim()) return "Slug обязателен";
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(formData.slug))
      return "Slug: только строчные латинские буквы, цифры и дефисы";
    return null;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setServerError(null);

    const validationError = validate();
    if (validationError) {
      setServerError(validationError);
      return;
    }

    setIsSubmitting(true);

    try {
      // Only send coverUrl when it's a real HTTP URL — never send base64
      const coverUrl = formData.coverPreview?.startsWith("http")
        ? formData.coverPreview
        : undefined;

      const created = await createCourse({
        title: formData.title.trim(),
        slug: formData.slug.trim(),
        subtitle: formData.subtitle.trim() || undefined,
        description: formData.description.trim() || undefined,
        level: formData.level,
        price: Number(formData.price),
        currency: formData.currency,
        coverUrl,
      });

      router.push("/courses/" + (created.Slug || created.ID));
    } catch (err) {
      setServerError(
        err instanceof Error
          ? err.message
          : "Произошла ошибка при создании курса",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  // ── Derived state ─────────────────────────────────────────────────────────────

  const canProceed = Boolean(formData.title.trim() && formData.slug.trim());

  // ── Render ────────────────────────────────────────────────────────────────────

  return (
    <div className="relative min-h-screen overflow-hidden">
      <PageBackground />

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* ── Top bar ── */}
        <header className="bg-white/5 backdrop-blur-xl border-b border-white/10 px-6 py-4 flex items-center justify-between gap-4">
          {/* Left: back link */}
          <Link
            href="/courses"
            className="flex items-center gap-2 text-indigo-300 hover:text-indigo-200 transition-colors shrink-0"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="hidden sm:inline text-sm font-medium">
              Назад к курсам
            </span>
          </Link>

          {/* Center: logo */}
          <Logo size="sm" href="/" />

          {/* Right: step controls */}
          <div className="flex items-center gap-3">
            <span className="text-indigo-300/60 text-sm hidden sm:block">
              Шаг {step} из 2
            </span>

            <Button
              variant="secondary"
              size="sm"
              type="button"
              disabled={step === 1}
              onClick={() => goToStep(1)}
            >
              Назад
            </Button>

            {step === 2 ? (
              <Button
                variant="primary"
                size="sm"
                form="course-form"
                type="submit"
                loading={isSubmitting}
              >
                <Save className="w-4 h-4" />
                {isSubmitting ? "Создание..." : "Создать курс"}
              </Button>
            ) : (
              <Button
                variant="primary"
                size="sm"
                type="button"
                disabled={!canProceed}
                onClick={() => goToStep(2)}
              >
                Продолжить
              </Button>
            )}
          </div>
        </header>

        {/* ── Main content ── */}
        <main className="flex-1 p-6 lg:p-10">
          <div className="max-w-4xl mx-auto">
            {/* Page title */}
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shrink-0">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-4xl md:text-5xl font-bold text-white">
                  Новый курс
                </h1>
              </div>
              <p className="text-indigo-200/70 text-lg pl-15">
                Заполните информацию, чтобы курс появился в каталоге
              </p>
            </div>

            {/* Global error banner */}
            {serverError && (
              <div className="mb-8 px-5 py-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm">
                {serverError}
              </div>
            )}

            <form
              id="course-form"
              onSubmit={handleSubmit}
              className="space-y-12"
            >
              {/* ── Step 1: Basic info ── */}
              {step === 1 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Left column */}
                  <div className="space-y-6">
                    <Input
                      id="title"
                      name="title"
                      label="Название курса *"
                      placeholder="Например: Полный курс по React и Next.js 2026"
                      value={formData.title}
                      onChange={handleTitleChange}
                      required
                    />

                    <Input
                      id="subtitle"
                      name="subtitle"
                      label="Подзаголовок"
                      placeholder="Короткое описание, которое зацепит студента"
                      value={formData.subtitle}
                      onChange={handleChange}
                    />

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="level"
                        className="text-sm font-semibold text-white/90"
                      >
                        Уровень сложности
                      </label>
                      <select
                        id="level"
                        name="level"
                        value={formData.level}
                        onChange={handleChange}
                        className={selectClass}
                      >
                        <option value="beginner">Начинающий</option>
                        <option value="intermediate">Средний</option>
                        <option value="advanced">Продвинутый</option>
                      </select>
                    </div>
                  </div>

                  {/* Right column */}
                  <div className="space-y-6">
                    {/* Slug field with auto-generate hint */}
                    <div>
                      <Input
                        id="slug"
                        name="slug"
                        label="Slug (URL-адрес) *"
                        placeholder="react-nextjs-2026"
                        value={formData.slug}
                        onChange={handleSlugChange}
                        required
                        pattern="^[a-z0-9]+(?:-[a-z0-9]+)*$"
                        rightElement={
                          slugManuallyEdited ? (
                            <button
                              type="button"
                              onClick={resetSlug}
                              title="Сбросить к авто-сгенерированному"
                              className="text-indigo-400 hover:text-indigo-200 transition-colors"
                            >
                              <RefreshCw className="w-4 h-4" />
                            </button>
                          ) : undefined
                        }
                      />
                      <p className="mt-1.5 text-xs text-indigo-300/60">
                        {slugManuallyEdited
                          ? "Ручной режим — только строчные латинские буквы, цифры и дефисы"
                          : "Авто-генерируется из названия"}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <Input
                        id="price"
                        name="price"
                        label="Цена"
                        type="number"
                        min="0"
                        step="0.01"
                        value={formData.price}
                        onChange={handleChange}
                      />

                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="currency"
                          className="text-sm font-semibold text-white/90"
                        >
                          Валюта
                        </label>
                        <select
                          id="currency"
                          name="currency"
                          value={formData.currency}
                          onChange={handleChange}
                          className={selectClass}
                        >
                          <option value="EUR">EUR</option>
                          <option value="USD">USD</option>
                          <option value="RUB">RUB</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ── Step 2: Cover + description ── */}
              {step === 2 && (
                <div className="space-y-10">
                  {/* Cover upload */}
                  <section className="card-glass p-8 md:p-10">
                    <h2 className="text-2xl font-bold text-white mb-6">
                      Обложка курса
                    </h2>

                    <div className="flex flex-col md:flex-row gap-8 items-start">
                      {/* Drop zone */}
                      <div
                        className="w-full md:w-80 shrink-0 aspect-video rounded-2xl overflow-hidden border-2 border-dashed border-white/20 flex items-center justify-center relative group cursor-pointer hover:border-indigo-500/50 transition-colors"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        {formData.coverPreview ? (
                          <>
                            <img
                              src={formData.coverPreview}
                              alt="Preview"
                              className="w-full h-full object-cover"
                            />
                            <button
                              type="button"
                              onClick={removeCover}
                              className="absolute top-3 right-3 bg-red-600/80 hover:bg-red-600 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                              aria-label="Удалить обложку"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </>
                        ) : (
                          <div className="text-center p-6">
                            <Upload className="w-12 h-12 text-white/40 mx-auto mb-3" />
                            <p className="text-white/70 text-sm">
                              Нажмите или перетащите изображение
                            </p>
                            <p className="text-white/40 text-xs mt-1">
                              Рекомендуется: 1920×1080
                            </p>
                          </div>
                        )}
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handleCoverChange}
                          className="hidden"
                        />
                      </div>

                      {/* Tips */}
                      <div className="flex-1">
                        <p className="text-indigo-200/80 mb-4 leading-relaxed">
                          Красивая обложка значительно повышает
                          привлекательность курса в каталоге.
                        </p>
                        <ul className="space-y-2 text-sm text-indigo-200/60">
                          <li>• Формат: JPG, PNG, WebP</li>
                          <li>• Размер до 5 МБ</li>
                          <li>• Соотношение сторон 16:9</li>
                        </ul>
                      </div>
                    </div>
                  </section>

                  {/* Description */}
                  <section className="card-glass p-8 md:p-10">
                    <h2 className="text-2xl font-bold text-white mb-6">
                      Описание курса
                    </h2>
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="description"
                        className="text-sm font-semibold text-white/90"
                      >
                        Краткое описание
                      </label>
                      <textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows={6}
                        placeholder="Расскажите, что получит студент после прохождения курса..."
                        className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-indigo-400/50 transition-all resize-none"
                      />
                    </div>
                  </section>
                </div>
              )}
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}
