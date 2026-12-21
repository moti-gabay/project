import Link from 'next/link';
import React from 'react'

type Props = {
    pathname: string;
    params: Record<string, string | undefined>;
    page: number;
    total: number;
    totalPages: number;
}

export default function Pageination({ pathname, params,page, total, totalPages }: Props) {

    if(totalPages <= 1){
        return null;
    }

    const link = (p:number) => {

    }

    const box = "flex h-9 min-w-9 items-center justfiy-center rounded-lg border px-3 text-sm"

    return (
        <nav>

            {page > 1 ? <Link href="/taks">Prev</Link> : <span className={`${box} test-grey-300`}>Prev</span> }

            
        </nav>
    )
}
