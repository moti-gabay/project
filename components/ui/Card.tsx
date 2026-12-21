import type { ComponentProps } from "react";

export default function Card({ className = "", ...props }: ComponentProps<"div">) {
    return <div {...props} className={`rounded-xl border border-gray-200 bg-white ${className}`} />;
}
