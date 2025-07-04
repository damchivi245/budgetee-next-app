import Logo from '@/components/Logo'
import React, { ReactNode } from 'react'

const layout = ({ children }: { children: ReactNode }) => {
    return (
        <div className='relative flex size-full flex-col gap-4 items-center justify-center p-2 md:p-6 '>
            <Logo />
            <div className="">{children}</div>
        </div>
    )
}

export default layout   