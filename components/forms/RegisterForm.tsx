"use client";

import React, { useState } from 'react'
import Filed from './Filed';
import { useForm } from "react-hook-form"
import { RegisterValues } from '@/types/types';
import SubmitButton from './SubmitButton';
import Link from 'next/link';
import { login, registerReq } from "../../lib/auth"
import { toast } from "sonner"
import { useRouter } from 'next/navigation';
import { emailRules, nameRules, passwordRules } from '@/lib/validation';
export const filedStyle = "w-full rounded-lg border px-3 py-2"
function RegisterForm() {


    const { register, handleSubmit, reset, formState: { isSubmitting, errors } } = useForm<RegisterValues>({
        defaultValues: { name: "", email: "", password: "" }
    })
    const router = useRouter()
    const onSubmit = async (values: RegisterValues) => {
        await registerReq(values)
        toast('ההרשמה הצליחה')
        await login(values)
        router.refresh()
        reset()

    }
    return (
        <form noValidate className='space-y-4' onSubmit={handleSubmit(onSubmit)}>
            <div>
                <h1 className='text-2xl font-bold'>הרשמה</h1>
                <p className='mt-1 text-sm text-gray-500'>יוצרים חשבון ומתחילים להוסיף משימות.</p>
            </div>

            <Filed {...register('name', nameRules)} error={errors.name?.message} label='שם מלא' name='name' placeholder='דנה לוי' />

            <Filed {...register('email', emailRules)} error={errors.email?.message} type='email' label='אימייל' name='email' placeholder='you@example.com' dir='ltr' style='text-right' />

            <div>
                <Filed {...register("password", passwordRules)} error={errors.password?.message} type='password' label='סיסמה' name='password' />
                <span className='mt-1 block text-xs text-gray-400'>לפחות 6 תווים</span>
            </div>

            <SubmitButton pending={isSubmitting}>יצירת חשבון</SubmitButton>

            <p className='text-center text-sm text-gray-500'>
                כבר רשומים? <Link href={"/login"} className='font-medium text-indigo-700 hover:underline'>להתחברות</Link>
            </p>
        </form>
    )
}

export default RegisterForm;