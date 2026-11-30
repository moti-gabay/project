import TasksList from '@/components/tasks/TasksList'
import { Suspense } from 'react'

function Taskspage() {
   return (
      <Suspense fallback={<p className='text-grey-500 ms-3'>Loading...</p>}>
         <TasksList />
      </Suspense>
   )
}

export default Taskspage