import "server-only";
import { cookies } from "next/headers";
import { API_BASE } from "./api";
import type { User } from "@/types/user";

/**
 * Fetches the current user from the session cookie.
 * Safe to call from any server component — returns null if unauthenticated or on error.
 */
export async function getUser(): Promise<User | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get("session")?.value;

  if (!token) return null;

  try {
    const res = await fetch(`${API_BASE}/me`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: token,
      },
      // Always fresh — user data must not be stale
      cache: "no-store",
    });

    if (!res.ok) return null;

    const data = await res.json();
    return data?.data?.user ?? null;
  } catch {
    return null;
  }
}

/**
 * Returns the raw session token from cookies, or empty string.
 * Use this when you need the token itself (e.g. to forward to API calls).
 */
export async function getToken(): Promise<string> {
  const cookieStore = await cookies();
  return cookieStore.get("session")?.value ?? "";
}
