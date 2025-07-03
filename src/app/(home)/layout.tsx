import Navbar from '@/components/Navbar'
import React, { ReactNode } from 'react'

const layout = ({ children }: { children: ReactNode }) => {
    return (

        <div className="flex flex-col">
            <Navbar />
            {children}
        </div>
    )
}

export default layout