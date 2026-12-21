'use client';
import { NewTask } from '@/types/types';
import { useForm } from "react-hook-form";
import Filed from '../forms/Filed';
import SubmitButton from '../forms/SubmitButton';
import { filedStyle } from '../forms/RegisterForm';
import { addTask } from '@/lib/task';
import { useRouter } from 'next/navigation';





function AddTaskForm() {

    const router = useRouter()

    const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<NewTask>({
        defaultValues: {
            title: ""
        }
    })

    const onSubmit = async (values: NewTask) => {
        try {
            const res = await addTask(values);
            router.refresh()
            reset()
        } catch (error) {
            console.log(error)
        }
    }




    return (
        <div className='w-[80%] mx-auto'>
            <h1 className='mx-auto w-[20%]'>Add New Task</h1>
            <form onSubmit={handleSubmit(onSubmit)}>

                <Filed {...register("title")} style={filedStyle} name="title" label='title' />
                <SubmitButton pending={isSubmitting}>Add Task</SubmitButton>
            </form>
        </div>
    )
}

export default AddTaskForm