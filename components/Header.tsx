import { getCurrnetUser } from '@/lib/server-api'
import Link from 'next/link'
import React from 'react'
import LogoutButton from './forms/LogoutButton'

async function Header() {
    const user = await getCurrnetUser().catch(() => null)
    return (

        <div>

            <nav className="algin-center bold flex gap-4 border-b p-4 w-full bg-indigo-600 text-white">
                <Link href="/about">About</Link>
                {user ? (
                    <>
                        <Link href="/tasks">Tasks</Link>
                        <Link href="/addTask">Add Task</Link>
                        <LogoutButton>Logout</LogoutButton>

                    </>
                ) : (
                    <>
                        <Link href="/login">Login</Link>
                        <Link href="/register">Register</Link>
                    </>
                )}
            </nav>
        </div>
    )
}

export default Header