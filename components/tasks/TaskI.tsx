"use client"
import { ApiError } from '@/lib/api';
import { deleteTask, setDone } from '@/lib/task';
import { Task } from '@/types/types';
import { Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import ConfirmButton from '../forms/ConfirmButton';

// Fixed locale + time zone: server render and hydration produce the same string
const dateFormat = new Intl.DateTimeFormat('he-IL', { timeZone: 'Asia/Jerusalem' });

function TaskItem({ task }: { task: Task }) {
    const { title, done, _id } = task;
    const router = useRouter();
    const [pending, setPending] = useState(false)
    const [error, setError] = useState("")
    async function run(action: () => Promise<unknown>) {
        setPending(true)
        setError("")
        try {
            await action()
            router.refresh()
        } catch (error) {
            if (error instanceof ApiError && error.status === 401) {
                router.push("/session-expierd?next=/tasks");
                return;
            }
            if (error instanceof ApiError && error.status === 404) {
                router.refresh()
                return;
            }
            setError(error instanceof ApiError ? error.message : "Something went wrong")

        } finally {
            setPending(false)
        }
    }


    return (
        <li className='flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3'>
            <input
                type="checkbox"
                checked={done}
                onChange={() => {
                    run(() => setDone(_id || "", !done))
                }}
                aria-label={`סימון "${title}" כבוצעה`}
                className='size-5 shrink-0 accent-indigo-600'
            />
            <Link className={task.done ? "flex-1 text-gray-400 line-through" : "flex-1 hover:underline"} href={`/tasks/${task._id}`}>
                {title}
            </Link>
            <span className='text-xs text-gray-400' dir="ltr">{dateFormat.format(new Date(task.createdAt))}</span>
            <ConfirmButton
                title="למחוק את המשימה?"
                message={`"${task.title}" תימחק. אי אפשר לבטל את הפעולה.`}
                onConfirm={() => run(() => deleteTask(_id || ""))}
                className='rounded-md p-1.5 text-gray-500 hover:bg-rose-50 hover:text-rose-600'
            >
                <Trash2 className='size-4' aria-hidden />
                <span className='sr-only'>מחיקה</span>
            </ConfirmButton>
            {/* <button className='border bg-green-500 p-1 m-1' onClick={() => run(() => deleteTask(_id || ""))}><Trash2 /></button> */}
        </li >
    )
}

export default TaskItem
