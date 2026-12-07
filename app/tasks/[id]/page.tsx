
import { getMyTask, getMyTasks, requireUser } from '@/lib/server-api'
import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React, { Suspense } from 'react'

export const metadata: Metadata = { title: "Task" }

export default function TaskPage({ params }: { params: PageProps<"/tasks/[id]"> }) {

    return (
        <div>

            <Link href="/tasks" className='text-sm underline'>My tasks</Link>
            <Suspense fallback={<p className='text-gray-500'>Loading...</p>}>
                <TaskDetails params={params} />
            </Suspense>
        </div>
    )
}


async function TaskDetails({ params }: { params: PageProps<"/tasks/[id]">["params"] }) {
    const { id } = await params;
    await requireUser(`/tasks/${id}`);
    const task = await getMyTask(id);
    if (!task) notFound();

    return (
        <article className='space-y-2 rounded-lg border p-4'>
            <h1 className='text-xl font-bold'>{task.title}</h1>
            <p className='text-sm text-grey-500'>{task.done ? "Done" : "Not done yes"}</p>
            {/* <p>Create {new Date(task.createdAt.toLcolcalDateString("en-GB"))}</p> */}
        </article>
    )
}