"use client"
import { ApiError } from '@/lib/api';
import { deleteTask, setDone } from '@/lib/task';
import { Task } from '@/types/types';
import { Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import ConfirmButton from '../forms/ConfirmButton';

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
        <li className='m-3 w-full'>
            <span>
                <Link className={task.done ? "flex-1 text-grey-400 line-through" : "flex-1 hover:underline"} href={`/tasks/${task._id}`}>

                    {title}
                </Link>
                <button className='border bg-green-500 p-1 m-1' onClick={() => {
                    run(() => setDone(_id || "", !done))
                }
                } >
                    {done ? "V" : "X"}
                </button>
                <ConfirmButton title="Delete this task?" message={`"${task.title}" will be deleted. This can't be undone.`} onConfirm={() => run(() => deleteTask(_id || ""))}><Trash2 /></ConfirmButton>
                {/* <button className='border bg-green-500 p-1 m-1' onClick={() => run(() => deleteTask(_id || ""))}><Trash2 /></button> */}
            </span>
        </li >
    )
}

export default TaskItem
