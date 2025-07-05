import { getBalanceStatsResponseType } from '@/app/api/stats/balance/route';
import SkeletonWrapper from '@/components/SkeletonWrapper';
import { Card } from '@/components/ui/card';
import { UserSettings } from '@/generated/prisma';
import { DateToUTCDate, GetFormatForCurrency } from '@/lib/helpers';
import { useQuery } from '@tanstack/react-query';
import { TrendingDownIcon, TrendingUp, WalletIcon } from 'lucide-react';
import React, { ReactNode, useCallback, useMemo } from 'react';
import CountUp from "react-countup"

interface StatsCardsSectionProps {
    userSettings: UserSettings;
    from: Date;
    to: Date
}

const StatsCardsSection = ({ userSettings, from, to }: StatsCardsSectionProps) => {
    const statsQuery = useQuery<getBalanceStatsResponseType>({
        queryKey: ["overview", "stats", from, to],
        queryFn: () => fetch(`/api/stats/balance?from=${DateToUTCDate(from)}&to=${DateToUTCDate(to)}`)
            .then(res => res.json())
    });
    const formatter = useMemo(() => {
        return GetFormatForCurrency(userSettings.currency)
    }, [userSettings.currency])

    const income = statsQuery.data?.income || 0
    const expense = statsQuery.data?.expense || 0

    const balance = income - expense

    return (
        <div className='relative flex w-full flex-wrap gap-2 md:flex-nowrap items-center justify-center '>
            <SkeletonWrapper isLoading={statsQuery.isLoading}>
                <StatCard
                    formatter={formatter}
                    value={income}
                    title="Income"
                    icon={<TrendingUp
                        size={60}
                        className="rounded-md p-2 border text-green-600 bg-green-100 border-green-300 dark:bg-green-900 dark:text-green-400 dark:border-green-700"
                    />}
                />
            </SkeletonWrapper>
            <SkeletonWrapper isLoading={statsQuery.isLoading}>
                <StatCard
                    formatter={formatter}
                    value={expense}
                    title="Expense"
                    icon={
                        <TrendingDownIcon
                            size={60}
                            className="rounded-md p-2 border text-rose-600 bg-rose-100 border-rose-300 dark:bg-rose-900 dark:text-rose-400 dark:border-rose-700"
                        />}
                />
            </SkeletonWrapper>
            <SkeletonWrapper isLoading={statsQuery.isLoading}>
                <StatCard
                    formatter={formatter}
                    value={balance}
                    title="Balance"
                    icon={
                        <WalletIcon
                            size={60}
                            className="rounded-md p-2 border text-violet-600 bg-violet-100 border-violet-300 dark:bg-violet-900 dark:text-violet-400 dark:border-violet-700"
                        />}
                />
            </SkeletonWrapper>




        </div>
    );
};

export default StatsCardsSection;

function StatCard({ formatter, value, title, icon }: {
    formatter: Intl.NumberFormat,
    icon: ReactNode,
    title: string,
    value: number
}) {
    const formatFn = useCallback((value: number) => {
        return formatter.format(value)
    }, [formatter])
    return (
        <Card className='flex h-full w-full items-center justify-center gap-2 p-2'>
            <div className='flex items-center justify-start gap-2 w-full'>
                <div className="text-white">{icon}</div>
                <div className="flex flex-col justify-between items-start gap-0">
                    <p className="text-sm text-muted-foreground">{title}</p>
                    <CountUp
                        preserveValue
                        redraw={false}
                        end={value}
                        decimals={2}
                        formattingFn={formatFn}
                        className='text-2xl'
                    />
                </div>
            </div>

        </Card>
    )
}