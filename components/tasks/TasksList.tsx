
import TaskItem from './TaskI';
import { getMyTasks, requireUser } from '@/lib/server-api';
import AddTaskForm from './AddTaskForm';
import Pageination from '../Pageination';

async function TasksList() {
    const user = await requireUser("/tasks");
    const { items, total, totalPages } = await getMyTasks({ page: 1 });

    return (
        <div>
            <h1 className='text-xl font-bold'>
                {user?.name}'s Tasks
            </h1>
            <AddTaskForm />
            {items.length === 0 ? (
                <p className='text-grey-500 '>No tasks yet.</p>
            ) : (
                <ul className='divide-y rounded-lg border'>
                    {items.map(t => <TaskItem key={t._id} task={t} />)}
                </ul>
            )}
            <Pageination  pathname="/tasks" params={{}} page={1} total={total} totalPages={totalPages} />
        </div>
    )
}

export default TasksList
