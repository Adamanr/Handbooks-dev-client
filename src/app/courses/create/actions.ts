"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { API_BASE } from "@/lib/api";
import { ERR } from "@/lib/errors";

export interface CreateCoursePayload {
  title: string;
  slug: string;
  subtitle?: string;
  description?: string;
  level: string;
  price: number;
  currency: string;
  coverUrl?: string;
}

export interface CreatedCourse {
  ID: string;
  Slug: string;
}

export async function createCourse(
  payload: CreateCoursePayload,
): Promise<CreatedCourse> {
  const cookieStore = await cookies();
  const token = cookieStore.get("session")?.value ?? "";

  // coverUrl must be a real HTTP URL — never send base64 data URIs to the API
  const safePayload: CreateCoursePayload = {
    ...payload,
    coverUrl: payload.coverUrl?.startsWith("http")
      ? payload.coverUrl
      : undefined,
  };

  const res = await fetch(`${API_BASE}/courses`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: token,
    },
    body: JSON.stringify(safePayload),
  });

  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    // NOTE: no Cyrillic in this throw — see src/lib/errors.ts for the message
    throw new Error(
      errData.message ?? errData.error ?? ERR.courseCreateFailed(res.status),
    );
  }

  const json = await res.json();

  // API may wrap the result in different ways depending on the version:
  //   { data: { course: {...} } }  ← nested
  //   { data: { ...fields } }      ← flat under data
  //   { ...fields }                ← top-level (rare)
  const raw = json?.data?.course ?? json?.data ?? json?.course ?? json;

  // Normalise field names: the API sometimes returns PascalCase (ID, Slug),
  // sometimes camelCase (id, slug) depending on the endpoint.
  const ID: string = raw?.ID ?? String(raw?.id ?? "");
  const Slug: string = raw?.Slug ?? raw?.slug ?? "";

  if (!ID && !Slug) {
    console.error(
      "[createCourse] unexpected response shape:",
      JSON.stringify(json),
    );
    // NOTE: no Cyrillic on this line — message comes from ERR constant
    throw new Error(ERR.courseUnexpectedFormat);
  }

  // Invalidate the courses list cache so the new course appears immediately
  revalidatePath("/courses");

  return { ID, Slug };
}
