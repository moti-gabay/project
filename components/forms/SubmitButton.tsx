import React from 'react'

export default function SubmitButton({ children, onClick, type }: any) {
  return (
    <div>
      <button type={type} onClick={onClick} className='border border-black rounded-lg w-full my-3 bg-indigo-600 text-white'>{children}</button>
    </div>
  )
}
