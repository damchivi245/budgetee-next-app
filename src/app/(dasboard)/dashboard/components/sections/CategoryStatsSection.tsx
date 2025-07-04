import { GetCategoriesStatsResponseType } from '@/app/api/stats/categories/route';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { UserSettings } from '@/generated/prisma';
import { DateToUTCDate, GetFormatForCurrency } from '@/lib/helpers';
import { TransactionType } from '@/types/transactionType';
import { useQuery } from '@tanstack/react-query';
import React, { useMemo } from 'react';

interface CategoryStatsSectionProps {
    userSettings: UserSettings;
    from: Date;
    to: Date
}

const CategoryStatsSection = ({ userSettings, from, to }: CategoryStatsSectionProps) => {
    const statsQuery = useQuery({
        queryKey: ["overview", "stats", "categories", from, to],
        queryFn: () => fetch(`/api/stats/categories?from=${DateToUTCDate(from)}&to=${DateToUTCDate(to)}`).then(res => res.json())
    })

    const formatter = useMemo(() => {
        return GetFormatForCurrency(userSettings.currency)
    }, [userSettings.currency])

    return (
        <div className='flex w-full flex-wrap gap-2 md:flex-nowrap'>
            <CategoriesCard
                formatter={formatter}
                type="income"
                data={statsQuery.data || []}
            />
            <CategoriesCard
                formatter={formatter}
                type="expense"
                data={statsQuery.data || []}
            />
        </div>
    );
};

export default CategoryStatsSection;

const CategoriesCard = ({ formatter, type, data }:
    {
        type: TransactionType,
        formatter: Intl.NumberFormat,
        data: GetCategoriesStatsResponseType
    }) => {
    const filteredData = data.filter(el => el.type === type)
    const totals = filteredData.reduce((acc, el) => acc + (el._sum?.amount || 0), 0)
    return (
        <>
            <Card className='size-full col-span-6'>
                <CardHeader>
                    <CardTitle className='grid grid-flow-row justify-between gap-2 text-muted-foreground md:grid-flow-col'>

                    </CardTitle>
                </CardHeader>
                <div className="flex items-center justify-between gap-2">
                    {filteredData.length === 0 ? (
                        <div className="flex flex-col h-60 w-full items-center justify-center">
                            <p className="text-xl">No data for the selected period</p>
                            <p className="text-muted-foreground">Try selecting a different period or adding new {type === "income" ? "income" : "expense"}</p>
                        </div>
                    ) : (
                        <ScrollArea className='h-60 w-full px-4'>
                            <div className="flex flex-col w-full gap-4 p-4">
                                {filteredData.map((item) => {
                                    const amount = item._sum.amount || 0;
                                    const percentage = (amount * 100) / (totals || amount)

                                    return (
                                        <div className="flex flex-col gap-2" key={item.category}>
                                            <div className="flex items-center justify-between">
                                                <span className="flex items-center text-muted-foreground">
                                                    {item.categoryIcon} {item.category}
                                                </span>
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        </ScrollArea>
                    )}


                </div>
            </Card>
        </>
    )
}