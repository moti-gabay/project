import type { ComponentProps } from "react";

const variants = {
    primary: "bg-indigo-600 text-white hover:bg-indigo-700",
    secondary: "border border-gray-200 hover:bg-gray-50",
    danger: "border border-rose-200 text-rose-600 hover:bg-rose-50",
};

const sizes = {
    md: "rounded-lg px-4 py-2.5",
    sm: "rounded-lg px-4 py-2 text-sm",
    xs: "rounded-md px-2.5 py-1 text-xs",
};

type Variant = keyof typeof variants;
type Size = keyof typeof sizes;

export function buttonClass(variant: Variant = "primary", size: Size = "md", className = "") {
    return `inline-flex items-center justify-center gap-1 font-medium disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${sizes[size]} ${className}`;
}

type Props = ComponentProps<"button"> & { variant?: Variant; size?: Size };

export default function Button({ variant, size, className, ...props }: Props) {
    return <button {...props} className={buttonClass(variant, size, className)} />;
}
