import TasksList from '@/components/tasks/TasksList'
import { Suspense } from 'react'

function Taskspage() {
   return (
      <main className='mx-auto w-full max-w-2xl space-y-4 px-4 py-8'>
         <Suspense fallback={<p className='text-gray-500'>טוען...</p>}>
            <TasksList />
         </Suspense>
      </main>
   )
}

export default Taskspage