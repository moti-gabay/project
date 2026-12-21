import "server-only"
import { Page, Task, User } from "@/types/types";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

// next.config.ts and lib/server-api.ts
const API_URL = (process.env.API_URL ?? "http://localhost:3001").replace(/\/+$/, "");

async function apiFetch(path: string): Promise<Response> {
    const cookieStore = await cookies();
    return fetch(`${API_URL}/api${path}`, {
        headers: { Cookie: cookieStore.toString() }
    })
}

export async function getCurrnetUser(): Promise<User | null> {
    const cookieStore = await cookies();
    if (!cookieStore.has("token")) {
        return null;
    }
    const res = await apiFetch("/auth/me");
    if (res.status === 401) {
        return null;
    }
    if (!res.ok) {
        throw new Error(`API error ${res.status}`)
    }
    const { user }: { user: User } = await res.json();
    return user
}


export async function requireUser(currentPath: string) {
    const user = await getCurrnetUser();
    if (!user) {
        redirect(`/session-expired?next=${encodeURIComponent(currentPath)}`)
    }
    return user;
}

export async function getMyTasks(query: { page: number; done?: "false" | "true", q?: string }): Promise<Page<Task>> {
    const params = new URLSearchParams({ page: String(query.page) })
    if (query.done) {
        params.set("done", query.done)
    }
    if (query.q) {
        params.set("q", query.q)
    }
    const res = await apiFetch(`/tasks?${params}`);
    
    if (res.status === 401) {
        redirect(`/session-expired?next=/tasks`)
    }
    if (!res.ok) {
        throw new Error(`API error ${res.status}`)
    }
    return res.json();
}

export async function getMyTask(id: string): Promise<Task | null> {
    const res = await apiFetch(`/tasks/${encodeURIComponent(id)}`);
    if (res.status === 401) {
        redirect(`/session-expired?next=/tasks/${encodeURIComponent(id)}`)
    }
    if (res.status === 404 || res.status === 400) return null;
    if (!res.ok) {
        throw new Error(`API error ${res.status}`)
    }
    return res.json();
}



