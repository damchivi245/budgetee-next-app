"use client"

import { ReactNode } from "react"
import { UserContext } from "@/contexts/UserContext"

type SafeUser = {
    id: string
    firstName?: string | null
    lastName?: string | null
    email?: string
    imageUrl?: string
}

export const UserProvider = ({
    children,
    user,
}: {
    children: ReactNode
    user: SafeUser | null
}) => {
    return (
        <UserContext.Provider value={{ user }}>
            {children}
        </UserContext.Provider>
    )
}
