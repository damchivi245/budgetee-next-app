import prisma from '@/lib/prisma'
import { currentUser } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import React from 'react'
import DashboardView from './views/DashboardView'

const page = async () => {
    const user = await currentUser()
    if (!user) {
        redirect("/sign-in")
    }
    const userSetting = await prisma.userSettings.findUnique({
        where: {
            userId: user.id
        }

    })
    if (!userSetting) {
        redirect("/wizard")
    }

    return <DashboardView userSetting={userSetting} />
}

export default page