import type { ReactNode } from 'react'
import Button from '../ui/Button'

type Props = {
  children: ReactNode;
  pending?: boolean;
}

export default function SubmitButton({ children, pending }: Props) {
  return (
    <Button disabled={pending} className='w-full'>{children}</Button>
  )
}
