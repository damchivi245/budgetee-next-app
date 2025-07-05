"use client"


import { Button } from '@/components/ui/button'
import { useUserContext } from '@/contexts/UserContext'
import { PlusIcon } from 'lucide-react'
import React from 'react'
import TransactionAction from '../components/TransactionAction'
import { UserSettings } from '@/generated/prisma'
import OverviewSection from '../components/sections/OverviewSection'
import HistorySection from '../components/sections/HistorySection'

const DashboardView = ({ userSetting }: { userSetting: UserSettings }) => {
    const { user } = useUserContext()

    return (
        <div className='h-full'>
            <div className="border-b bg-card">
                <div className="container flex flex-wrap items-center justify-between gap-6 py-8 mx-auto md:px-0 px-4">
                    <p className="text-3xl font-bold">
                        Hello, {user?.fullName}! 👋
                    </p>
                    <div className="flex items-center gap-3">
                        <TransactionAction
                            trigger={
                                <Button className="border-green-600 text-white bg-green-800 hover:bg-green-700 active:bg-green-800 border">
                                    <PlusIcon size={8} /> New income
                                </Button>}
                            type="income"
                            mode="create"
                        />
                        <TransactionAction
                            trigger={
                                <Button className="border-rose-600 text-white bg-rose-800 hover:bg-rose-700 active:bg-rose-800 border">
                                    <PlusIcon size={8} /> New expense
                                </Button>}
                            type="expense"
                            mode="create"
                        />
                    </div>
                </div>
            </div>
            <OverviewSection userSettings={userSetting} />
            <HistorySection userSettings={userSetting} />
        </div>
    )
}

export default DashboardView