
import TaskItem from './TaskI';
import { getMyTasks, requireUser } from '@/lib/server-api';
import AddTaskForm from './AddTaskForm';
import Pageination from '../Pageination';

async function TasksList() {
    const user = await requireUser("/tasks");
    const { items, total, totalPages } = await getMyTasks({ page: 1 });

    return (
        <>
            <h1 className='text-2xl font-bold'>
                המשימות של {user?.name}
            </h1>
            <AddTaskForm />
            {items.length === 0 ? (
                <p className='rounded-xl border border-dashed border-gray-300 p-8 text-center text-gray-500'>אין משימות עדיין</p>
            ) : (
                <ul className='space-y-2'>
                    {items.map(t => <TaskItem key={t._id} task={t} />)}
                </ul>
            )}
            <Pageination  pathname="/tasks" params={{}} page={1} total={total} totalPages={totalPages} />
        </>
    )
}

export default TasksList
