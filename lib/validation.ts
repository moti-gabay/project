import type { RegisterOptions } from "react-hook-form";

// UX-only checks shaped like server/schema/user.ts. The server is the source of truth.
const EMAIL_RE = /^\S+@\S+\.\S+$/;

export const nameRules = {
    validate: (v: string) => v.trim().length >= 2 || "השם חייב להכיל לפחות 2 תווים",
} satisfies RegisterOptions;

export const emailRules = {
    pattern: { value: EMAIL_RE, message: "נדרש אימייל תקין" },
} satisfies RegisterOptions;

export const passwordRules = {
    minLength: { value: 6, message: "הסיסמה חייבת להכיל לפחות 6 תווים" },
    maxLength: { value: 30, message: "הסיסמה יכולה להכיל עד 30 תווים" },
} satisfies RegisterOptions;
