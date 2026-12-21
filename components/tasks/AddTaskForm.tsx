'use client';
import { NewTask } from '@/types/types';
import { useForm } from "react-hook-form";
import { addTask } from '@/lib/task';
import { useRouter } from 'next/navigation';
import { Plus } from 'lucide-react';
import Card from '../ui/Card';
import Input from '../ui/Input';
import Button from '../ui/Button';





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
        <Card className='p-3'>
            <form onSubmit={handleSubmit(onSubmit)} className='flex gap-2'>
                <Input {...register("title")} placeholder='מה צריך לעשות?' aria-label='משימה חדשה' className='min-w-0 flex-1' />
                <Button size='sm' disabled={isSubmitting}><Plus className='size-4' aria-hidden />הוספה</Button>
            </form>
        </Card>
    )
}

export default AddTaskForm
