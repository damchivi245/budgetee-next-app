/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import SkeletonWrapper from "@/components/SkeletonWrapper";
import HistoryPeriodSelector from "./HistoryPeriodSelector";
import { GetFormatForCurrency } from "@/lib/helpers";
import { useQuery } from "@tanstack/react-query";
import { cn } from "@/lib/utils";
import { UserSettings } from "@/generated/prisma";
import { Period, TimeFrame } from "@/types/transactionType";
import React, { memo, useCallback, useMemo, useState } from "react";
import CountUp from "react-countup";

interface HistorySectionProps {
  userSettings: UserSettings;
}

const HistorySection = ({ userSettings }: HistorySectionProps) => {
  const [timeframe, setTimeFrame] = useState<TimeFrame>("month");
  const [period, setPeriod] = useState<Period>({
    month: new Date().getMonth(),
    year: new Date().getFullYear(),
  });

  const formatter = useMemo(
    () => GetFormatForCurrency(userSettings.currency),
    [userSettings.currency]
  );

  const historyDataQuery = useQuery({
    queryKey: ["overview", "history", timeframe, period],
    queryFn: () =>
      fetch(
        `/api/history-data?timeframe=${timeframe}&year=${period.year}&month=${period.month}`
      ).then((res) => res.json()),
    staleTime: 1000 * 60 * 5,
  });

  const transformedData = useMemo(() => {
    if (!historyDataQuery.data) return [];
    return historyDataQuery.data.map((d: any) => {
      const { year, month, day } = d;
      const date = new Date(year, month, day || 1);
      const label =
        timeframe === "year"
          ? date.toLocaleDateString("en-US", { month: "long" })
          : date.toLocaleDateString("en-US", { day: "2-digit" });
      return { ...d, label };
    });
  }, [historyDataQuery.data, timeframe]);

  const dataAvailable = transformedData.length > 0;

  return (
    <div className="container flex flex-wrap items-end justify-between h-full gap-3 px-4 py-6 mx-auto">
      <h2 className="text-3xl font-bold ">History</h2>
      <Card className="w-full mt-2">
        <CardHeader className="gap-2">
          <CardTitle>
            <div className="flex flex-col items-center justify-between gap-2 md:flex-row">
              <HistoryPeriodSelector
                period={period}
                setPeriod={setPeriod}
                timeFrame={timeframe}
                setTimeFrame={setTimeFrame}
              />
              <div className="flex h-10 gap-2">
                <Badge
                  variant="outline"
                  className="flex items-center gap-2 text-xs rounded-full"
                >
                  <div className="bg-emerald-500 rounded-full size-4" />
                  Income
                </Badge>
                <Badge
                  variant="outline"
                  className="flex items-center gap-2 text-xs rounded-full"
                >
                  <div className="rounded-full size-4 bg-rose-500" />
                  Expense
                </Badge>
                <Badge
                  variant="outline"
                  className="flex items-center gap-2 text-xs rounded-full"
                >
                  <div className="rounded-full size-4 bg-violet-500" />
                  Balance
                </Badge>
              </div>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <SkeletonWrapper isLoading={historyDataQuery.isLoading}>
            {dataAvailable ? (
              <HistoryBarChart data={transformedData} formatter={formatter} />
            ) : (
              <Card className="flex h-[300px] flex-col items-center justify-center bg-background">
                <p className="text-3xl font-medium">No data</p>
                <p className="text-sm text-muted-foreground">
                  Try selecting a different period or adding new transactions
                </p>
              </Card>
            )}
          </SkeletonWrapper>
        </CardContent>
      </Card>
    </div>
  );
};

export default HistorySection;

const HistoryBarChart = memo(function HistoryBarChart({
  data,
  formatter,
}: {
  data: any[];
  formatter: Intl.NumberFormat;
}) {
  return (
    <ResponsiveContainer width={"100%"} height={300}>
      <BarChart height={300} data={data} barCategoryGap={5}>
        <defs>
          <linearGradient id="incomeBar" x1="0" y1="0" x2="0" y2="1">
            <stop offset={"0"} stopColor="#10b981" stopOpacity={"1"} />
            <stop offset={"1"} stopColor="#10b981" stopOpacity={"0"} />
          </linearGradient>
          <linearGradient id="expenseBar" x1="0" y1="0" x2="0" y2="1">
            <stop offset={"0"} stopColor="#ef4444" stopOpacity={"1"} />
            <stop offset={"1"} stopColor="#ef4444" stopOpacity={"0"} />
          </linearGradient>
        </defs>

        <CartesianGrid
          strokeDasharray="5 5"
          strokeOpacity={"0.2"}
          vertical={false}
        />
        <XAxis
          stroke="#828282"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          padding={{ left: 5, right: 5 }}
          dataKey="label"
        />
        <YAxis
          stroke="#828282"
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <Bar
          dataKey="income"
          label="Income"
          fill="url(#incomeBar)"
          radius={4}
          className="cursor-pointer"
        />
        <Bar
          dataKey="expense"
          label="Expense"
          fill="url(#expenseBar)"
          radius={4}
          className="cursor-pointer"
        />
        <Tooltip
          cursor={{ opacity: 0.1 }}
          content={(props) => (
            <CustomTooltip formatter={formatter} {...props} />
          )}
        />
      </BarChart>
    </ResponsiveContainer>
  );
});

const CustomTooltip = ({ active, payload, formatter }: any) => {
  if (!active || !payload || payload.length === 0) return null;
  const { income, expense } = payload[0].payload;

  return (
    <div className="min-w-[300px] rounded-lg border border-accent bg-background p-4 space-y-2">
      <TooltipRow
        formatter={formatter}
        label="Expense"
        value={expense}
        bgColor="bg-rose-500"
        textColor="text-rose-500"
      />
      <TooltipRow
        formatter={formatter}
        label="Income"
        value={income}
        bgColor="bg-emerald-500"
        textColor="text-emerald-500"
      />
      <TooltipRow
        formatter={formatter}
        label="Balance"
        value={income - expense}
        bgColor="bg-violet-500"
        textColor="text-violet-500"
      />
    </div>
  );
};

const TooltipRow = memo(function TooltipRow({
  formatter,
  label,
  value,
  bgColor,
  textColor,
}: {
  formatter: Intl.NumberFormat;
  label: string;
  value: number;
  bgColor: string;
  textColor: string;
}) {
  const formattingFn = useCallback(
    (val: number) => formatter.format(val),
    [formatter]
  );

  return (
    <div className="flex items-center gap-2">
      <div className={cn("size-4 rounded-full", bgColor)} />
      <div className="flex w-full justify-between">
        <p className="text-sm text-muted-foreground">{label}</p>
        <div className={cn("text-sm font-bold", textColor)}>
          <CountUp
            duration={0.5}
            preserveValue
            end={value}
            decimals={0}
            formattingFn={formattingFn}
            className="text-sm"
          />
        </div>
      </div>
    </div>
  );
});
