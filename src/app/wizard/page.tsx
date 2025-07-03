import { currentUser } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import React from 'react'
import WizardView from './views/WizardView'

const page = async () => {
    const user = await currentUser()

    if (!user) {
        redirect("/sign-in")
    }

    return <WizardView />
}

export default page