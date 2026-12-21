import type { ComponentProps } from "react";

const pill = "rounded-full px-2 py-0.5 text-xs";

const variants = {
    open: `${pill} bg-amber-50 text-amber-700`,
    done: `${pill} bg-emerald-50 text-emerald-700`,
    user: `${pill} bg-gray-100 text-gray-600`,
    admin: `${pill} bg-indigo-50 text-indigo-700`,
    count: "rounded bg-gray-100 px-1.5 text-xs",
};

type Props = ComponentProps<"span"> & { variant: keyof typeof variants };

export default function Badge({ variant, className = "", ...props }: Props) {
    return <span {...props} className={`${variants[variant]} ${className}`} />;
}
