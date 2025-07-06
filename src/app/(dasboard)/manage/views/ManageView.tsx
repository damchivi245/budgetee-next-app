"use client";

import CurrencyComboBox from "@/app/wizard/components/CurrencyComboBox";
import SkeletonWrapper from "@/components/SkeletonWrapper";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { TransactionType } from "@/types/transactionType";
import { useQuery } from "@tanstack/react-query";
import { TrendingDown, TrendingUp } from "lucide-react";
import React from "react";
import CategoryAction from "../../components/CategoryAction";
import { Category } from "@/generated/prisma";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import CategoryDeleteAction from "../../components/CategoryDeleteAction";

const ManageView = () => {
  return (
    <div className="size-full">
      <div className="border-b bg-card">
        <div className="container flex flex-wrap items-center justify-between gap-6 py-4 mx-auto">
          <div className="">
            <p className="text-3xl font-bold">Mange</p>
            <p className="text-muted-foreground">
              Manager your account settings and categories
            </p>
          </div>
        </div>
      </div>
      <div className="container flex flex-col gap-4 py-3 mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Currency</CardTitle>
            <CardDescription>
              Set your default currency for transactions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <CurrencyComboBox />
          </CardContent>
        </Card>
        <CategoryList type="income" />
        <CategoryList type="expense" />
      </div>
    </div>
  );
};

export default ManageView;

function CategoryList({ type }: { type: TransactionType }) {
  const categoriesQuery = useQuery<Category[]>({
    queryKey: ["categories", type],
    queryFn: () =>
      fetch(`/api/categories?type=${type}`).then((res) => res.json()),
  });

  const dataAvailable = categoriesQuery.data && categoriesQuery.data.length > 0;

  return (
    <SkeletonWrapper isLoading={categoriesQuery.isLoading}>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {type === "income" ? (
                <TrendingUp className="items-center p-2 rounded-lg size-12 bg-emerald-400/10 text-emerald-500" />
              ) : (
                <TrendingDown className="items-center p-2 rounded-lg size-12 bg-rose-400/10 text-rose-500" />
              )}
              <div className="">
                <p className="text-xl">
                  {type === "income" ? "Income" : "Expense"} categories
                </p>

                <div className="text-sm text-muted-foreground">
                  Sorted by Name
                </div>
              </div>
            </div>

            <CategoryAction
              successCallback={() => categoriesQuery.refetch()}
              type={type}
            />
          </CardTitle>
        </CardHeader>
        <Separator />
        {!dataAvailable ? (
          <div className="flex flex-col items-center justify-center w-full h-40">
            No{" "}
            <span
              className={cn(
                "m-1",
                type === "income" ? "text-emerald-500" : "text-red-500"
              )}
            >
              {type}
            </span>
            categories yet
          </div>
        ) : (
          <div className="grid grid-flow-row gap-2 p-2 sm:grid-flow-row sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {categoriesQuery.data.map((category: Category) => (
              <CategoryCard key={category.name} category={category} />
            ))}
          </div>
        )}
      </Card>
    </SkeletonWrapper>
  );
}

function CategoryCard({ category }: { category: Category }) {
  return (
    <div className="flex border-separate flex-col justify-between rounded-md border shadow-md shadow-black/[0.1] dark:shadow-white/[0.1]">
      <div className="flex flex-col items-center gap-2 p-4">
        <span className="text-3xl" role="img">
          {category.icon}
        </span>
        <span className="text-sm text-muted-foreground">{category.name}</span>
      </div>
      <CategoryDeleteAction
        category={category}
        trigger={
          <Button
            className="flex items-center w-full gap-2 border-separate rounded-t-none text-muted-foreground hover:bg-rose-500/40"
            variant={"secondary"}
          >
            Remove
          </Button>
        }
      />
    </div>
  );
}
