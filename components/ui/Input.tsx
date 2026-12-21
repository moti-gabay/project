import type { ComponentProps } from "react";

type Props = ComponentProps<"input"> & { invalid?: boolean };

export default function Input({ invalid, className = "", ...props }: Props) {
    const state = invalid
        ? "border-rose-300 focus:ring-rose-100"
        : "border-gray-300 focus:border-indigo-500 focus:ring-indigo-100";
    return (
        <input
            {...props}
            aria-invalid={invalid || undefined}
            className={`w-full rounded-lg border bg-white px-3 py-2 outline-none focus:ring-2 ${state} ${className}`}
        />
    );
}
