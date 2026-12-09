import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getMyTask, requireUser } from "@/lib/server-api";

export const metadata: Metadata = { title: "Task" };

// The same shape as /products/[id], with two differences:
// no generateStaticParams, and no "use cache". A task belongs to ONE user
export default function TaskPage({ params }: PageProps<"/tasks/[id]">) {
    return (
        <main className="mx-auto w-full max-w-xl space-y-4 p-6">
            <Link href="/tasks" className="text-sm underline">← My tasks</Link>
            {/* params and cookies are both request data: everything waits inside Suspense */}
            <Suspense fallback={<p className="text-gray-500">Loading...</p>}>
                <TaskDetails params={params} />
            </Suspense>
        </main>
    );
}

async function TaskDetails({ params }: { params: PageProps<"/tasks/[id]">["params"] }) {
    const { id } = await params;
    await requireUser(`/tasks/${id}`);
    const task = await getMyTask(id);
    if (!task) notFound();

    return (
        <article className="space-y-2 rounded-lg border p-4">
            <h1 className="text-2xl font-bold">{task.title}</h1>
            <p>{task.done ? "Done" : "Not done yet"}</p>
            <p className="text-sm text-gray-500">Created {new Date(task.createdAt).toLocaleDateString("en-GB")}</p>
        </article>
    );
}
