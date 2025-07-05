import React, { ReactNode } from 'react'
import { Skeleton } from './ui/skeleton'
import { cn } from '@/lib/utils'

interface Props {
    children: ReactNode
    isLoading: boolean
    fullWidth?: boolean
    className?: string
    height?: string
}

const SkeletonWrapper = ({
    children,
    isLoading,
    className,
    fullWidth = true,
}: Props) => {
    if (!isLoading) return <>{children}</>

    return (
        <Skeleton className={cn('animate-pulse rounded-md bg-muted-foreground', fullWidth && 'w-full', className)}>
            <div className="opacity-0 pointer-events-none select-none ">
                {children}
            </div>
        </Skeleton>
    )
}


export default SkeletonWrapper
