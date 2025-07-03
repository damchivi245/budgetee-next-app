"use client"

import Logo from '@/components/Logo'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import Link from 'next/link'
import React from 'react'
import CurrencyComboBox from '../components/CurrencyComboBox'
import { useUserContext } from '@/contexts/UserContext'

const WizardView = () => {
    const { user } = useUserContext()

    console.log("user", user)
    return (
        <div className='container flex max-w-2xl flex-col items-center justify-between gap-4'>
            <div className="">
                <h1 className="text-center text-3xl">
                    Welcome, <span className='ml-2 font-bold'>{user?.fullName}! 👋</span>
                </h1>
                <h3 className="mt-4 text-center text-base text-muted-foreground">
                    Let&apos;s get started by setting up your currency
                </h3>
                <h4 className="mt-2 text-center text-sm text-muted-foreground">
                    You can change these settings at any time
                </h4>
            </div>

            <Separator />

            <Card className='w-full'>
                <CardHeader>
                    <CardTitle>Currency</CardTitle>
                    <CardDescription>
                        Set your default currency for transaction
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <CurrencyComboBox />
                </CardContent>
            </Card>

            <Separator />

            <Button className='w-full' asChild>
                <Link href={"/dashboard"}>I&apos;m done! Take me to the dashboard</Link>
            </Button>

            <div className="mt-2">
                <Logo />
            </div>
        </div>
    )
}

export default WizardView