

import Link from 'next/link'
import React from 'react'

function TaskNotFound() {
    return (
        <div className='mx-auto max-w-xl space-y4 p-6 text-center'>

            <h1 className='text-2xl font-bold '>Task Not Fond</h1>

            <Link className='underline' href={"/tasks"}>Back to my Tasks</Link>
        </div>
    )
}

export default TaskNotFound