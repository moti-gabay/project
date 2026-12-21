import type { RegisterOptions } from "react-hook-form";

// Mirrors server/schema/user.ts. Keep in sync with the server.
// Same regex zod 4 uses for z.email() (zod/v4/core/regexes.js).
const EMAIL_RE = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;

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
