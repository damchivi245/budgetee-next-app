import Logo from '@/components/Logo'
import React, { ReactNode } from 'react'

const layout = ({ children }: { children: ReactNode }) => {
    return (
        <div className='relative flex h-screen w-full flex-col gap-4 items-center justify-center'>
            <Logo />
            <div className="">{children}</div>
        </div>
    )
}

export default layout