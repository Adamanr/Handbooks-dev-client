export type UserRole = "admin" | "instructor" | "student" | "";

export interface User {
  ID: string;
  Email: string;
  FullName: string;
  AvatarURL: string;
  Role: UserRole;
  CreatedAt: string;
  UpdatedAt: string;
  LastLoginAt: string | null;
}
