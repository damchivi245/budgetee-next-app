import React, { ReactNode } from 'react'

const layout = ({ children }: { children: ReactNode }) => {
    return (
        <div className="relative flex min-h-screen w-full flex-col items-center justify-center px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
            {children}
        </div>
    )
}

export default layout