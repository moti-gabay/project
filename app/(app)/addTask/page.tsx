import AddTaskForm from '@/components/tasks/AddTaskForm';
import React from 'react'

function AddTaskpage() {
    return (
        <main className='mx-auto w-full max-w-2xl space-y-4 px-4 py-8'>
            <h1 className='text-2xl font-bold'>משימה חדשה</h1>
            <AddTaskForm/>
        </main>
    )
}

export default AddTaskpage;