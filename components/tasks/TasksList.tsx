
import TaskItem from './TaskI';
import { getMyTasks, requireUser } from '@/lib/server-api';
import AddTaskForm from './AddTaskForm';

async function TasksList() {
    const user = await requireUser("/tasks");
    const tasks = await getMyTasks();
    console.log("user ",user);
    console.log("tasks ",tasks);
    


    return (
        <div>
            <h1 className='text-xl font-bold'>
                {user?.name}'s Tasks
            </h1>
            <AddTaskForm />
            {tasks.length === 0 ? (
                <p className='text-grey-500 '>No tasks yet.</p>
            ) : (
                <ul className='divide-y rounded-lg border'>
                    {tasks.map(t => <TaskItem key={t._id} task={t} />)}
                </ul>
            )}
        </div>
    )
}

export default TasksList
