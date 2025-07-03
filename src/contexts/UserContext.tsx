"use client"
import { User } from "@clerk/nextjs/server"
import { createContext, useContext } from "react"

type UserContextType = {
    user: User | null
}

export const UserContext = createContext<UserContextType>({
    user: null,
})

export const useUserContext = () => useContext(UserContext)
