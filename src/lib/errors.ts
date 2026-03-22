/**
 * Centralised user-facing error messages.
 *
 * WHY THIS FILE EXISTS
 * --------------------
 * Next.js dev-server uses a Rust-based code-frame highlighter that slices
 * source-file bytes at a fixed column offset.  When a Cyrillic character
 * straddles that boundary (e.g. 'д' at bytes 44-45) the Rust thread panics
 * and the whole request dies with a 500.
 *
 * Keeping all Cyrillic strings HERE and importing them at throw-sites means
 * the highlighted line only contains ASCII identifiers — no panic possible.
 */

export const ERR = {
  // ── Courses ──────────────────────────────────────────────────────────────
  courseCreateFailed: (status: number) =>
    "Ошибка " + String(status) + ": не удалось создать курс",

  courseUnexpectedFormat: "Сервер вернул неожиданный формат ответа",

  courseLoadFailed: "Не удалось загрузить курс. Попробуйте позже.",

  // ── Auth ─────────────────────────────────────────────────────────────────
  loginFailed: "Ошибка входа",

  registerFailed: "Ошибка при регистрации",

  // ── Generic ───────────────────────────────────────────────────────────────
  unknown: "Что-то пошло не так. Попробуйте ещё раз.",
} as const;
