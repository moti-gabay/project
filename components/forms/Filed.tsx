'use client'
import type { ComponentProps } from 'react'
import Input from '../ui/Input'

type FiledPropsType = Omit<ComponentProps<"input">, "style"> & {
    label: string;
    name: string;
    style?: string;
    type?: string;
    error?: string;
}

function Filed({ error, label, name, style, type = "text", ...inputProps }: FiledPropsType) {

    return (
        <label className="block">
            <span className="mb-1 block text-sm font-medium">{label}</span>
            <Input {...inputProps} className={style} type={type} name={name} invalid={!!error} />
            {error && <span className="mt-1 block text-xs text-rose-600">{error}</span>}
        </label>
    )
}

export default Filed