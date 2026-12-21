'use client'

import Filed from "./Filed"
import Link from "next/link";


import { useForm } from "react-hook-form";
import { LoginValues } from "@/types/types"
import { login } from "@/lib/auth"
import { useRouter } from 'next/navigation'
import SubmitButton from "./SubmitButton"
import { emailRules, passwordRules } from "@/lib/validation"

function LoginForm() {
    const router = useRouter();
    const { register, handleSubmit, resetField,reset, formState: { isSubmitting, errors } } = useForm<LoginValues>({
        defaultValues: { email: "", password: "" }
    })

    async function onSubmit(values: LoginValues) {
        try {
            const res = await login(values);
            reset()
            router.refresh()
            router.replace("/tasks")
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
                <h1 className="text-2xl font-bold">התחברות</h1>
                <p className="mt-1 text-sm text-gray-500">ברוכים השבים. התחברו כדי לראות את המשימות שלכם.</p>
            </div>
            <Filed {...register('email', emailRules)} error={errors.email?.message} type="email" label="אימייל" name="email" placeholder="you@example.com" dir="ltr" style="text-right" />
            <Filed type="password" {...register('password', passwordRules)} error={errors.password?.message} label="סיסמה" name="password" />
            <SubmitButton pending={isSubmitting}>התחברות</SubmitButton>
            <p className="text-center text-sm text-gray-500">
                אין לכם חשבון? <Link href={"/register"} className="font-medium text-indigo-700 hover:underline">להרשמה</Link>
            </p>
        </form>
    )
}

export default LoginForm