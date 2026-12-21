import { getCurrnetUser } from '@/lib/server-api'
import Link from 'next/link'
import React from 'react'
import LogoutButton from './forms/LogoutButton'
import NavLink from './NavLink'
import { buttonClass } from './ui/Button'

// "דנה לוי" -> "דל"
function initials(name: string) {
    return name.trim().split(/\s+/).slice(0, 2).map(w => w[0]).join('')
}

async function Header() {
    const user = await getCurrnetUser().catch(() => null)
    return (
        <header className="border-b border-gray-200 bg-white">
            <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-4">
                <div className="flex items-center gap-4">
                    <Link href="/tasks" className="flex items-center gap-2 font-bold">
                        <span className="grid size-7 place-items-center rounded-lg bg-indigo-600 text-sm text-white">✓</span>
                        משימות
                    </Link>
                    <nav className="flex gap-1 text-sm">
                        {user && <NavLink href="/tasks">המשימות שלי</NavLink>}
                        <NavLink href="/about">אודות</NavLink>
                    </nav>
                </div>
                {user ? (
                    <div className="flex items-center gap-2 text-sm">
                        <span aria-hidden className="grid size-7 place-items-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">{initials(user.name)}</span>
                        <span className="hidden sm:inline">{user.name}</span>
                        <LogoutButton className={buttonClass("secondary", "xs", "text-gray-600")}>התנתקות</LogoutButton>
                    </div>
                ) : (
                    <div className="flex items-center gap-2">
                        <Link href="/login" className={buttonClass("secondary", "xs")}>התחברות</Link>
                        <Link href="/register" className={buttonClass("primary", "xs")}>הרשמה</Link>
                    </div>
                )}
            </div>
        </header>
    )
}

export default Header