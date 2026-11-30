"use client"
function TaskError({ retry }: { error: unknown; retry: () => void }) {

    return (
        <div>error cant load your tasks
            <p>server avilbel right now!</p>
            <button onClick={() => retry()}>
                Try again
            </button>
        </div>
    )
}

export default TaskError;