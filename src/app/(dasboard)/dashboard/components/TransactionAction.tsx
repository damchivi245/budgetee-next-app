"use client"

import type React from "react"
import { useState, useCallback, useMemo, memo } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { format } from "date-fns"

import { CalendarIcon, DollarSign, FileText, Tag, TrendingUp, TrendingDown } from "lucide-react"

import ResponsiveContent from "@/components/ResponsiveContent"
import type { TransactionType } from "@/types/transactionType"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"
import {
    CreateTransactionSchema,
    type CreateTransactionSchemaType,
    type UpdateTransactionSchemaType,
} from "@/schemas/transactionSchema"
import CategoryPicker from "./CategoryPicker"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { CreateTransaction } from "../../_actions/transaction"
import { toast } from "sonner"
import { DateToUTCDate } from "@/lib/helpers"

interface TransactionActionProps {
    trigger: React.ReactNode
    type: TransactionType
    mode?: "create" | "update"
    initialData?: CreateTransactionSchemaType | UpdateTransactionSchemaType
}

// Memoized sub-components
const TransactionIcon = memo(({ type }: { type: TransactionType }) => {
    const iconProps = useMemo(
        () => ({
            className: "h-5 w-5",
            "aria-hidden": true,
        }),
        [],
    )

    return type === "income" ? <TrendingUp {...iconProps} /> : <TrendingDown {...iconProps} />
})
TransactionIcon.displayName = "TransactionIcon"

const TransactionSummary = memo(({ type, amount, transaction }: { type: TransactionType; amount: number, transaction: string }) => {
    const formattedAmount = useMemo(
        () =>
            new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD",
                minimumFractionDigits: 2,
            }).format(amount),
        [amount],
    )

    const amountColorClass = useMemo(() => (type === "income" ? "text-green-600" : "text-red-600"), [type])

    return (
        <div className="bg-muted/50 rounded-lg p-4 space-y-2">
            <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">Transaction Summary</h4>
            <div className="flex items-center justify-between gap-3 text-sm">
                <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">Type:</span>
                    <div className="font-medium capitalize">{type}</div>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">Transaction:</span>
                    <div className={cn("font-medium capitalize")}>{transaction}</div>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">Amount:</span>
                    <div className={cn("font-medium", amountColorClass)}>{formattedAmount}</div>
                </div>
            </div>
        </div>
    )
})
TransactionSummary.displayName = "TransactionSummary"

const TransactionAction = memo<TransactionActionProps>(
    ({ trigger, type, mode = "create", initialData }) => {
        const [open, setOpen] = useState(false)
        const queryClient = useQueryClient()
        const { mutateAsync, isPending } = useMutation({
            mutationFn: CreateTransaction,
        });
        // Memoize default values to prevent form recreation
        const defaultValues = useMemo(
            () => ({
                amount: initialData?.amount,
                description: initialData?.description || "",
                date: initialData?.date ? new Date(initialData.date) : new Date(),
                category: initialData?.category || "",
                type: initialData?.type || type,
            }),
            [initialData, type],
        )

        const form = useForm<CreateTransactionSchemaType>({
            resolver: zodResolver(CreateTransactionSchema),
            defaultValues,
            mode: "onChange", // Optimize validation timing
        })

        // Memoize handlers to prevent unnecessary re-renders
        const handleClose = useCallback(() => {
            setOpen(false)
        }, [])

        const handleOpen = useCallback(() => {
            setOpen(true)
        }, [])

        const onSubmit = useCallback(
            async (data: CreateTransactionSchemaType) => {
                toast.loading("Creating transaction...", { id: "create-transaction" });

                try {
                    const utcDate = await DateToUTCDate(data.date);
                    await mutateAsync({ ...data, date: utcDate });

                    toast.success("Transaction created successfully", {
                        id: "create-transaction",
                    });

                    form.reset({
                        type,
                        description: "",
                        amount: 0,
                        date: new Date(),
                        category: undefined
                    });
                    queryClient.invalidateQueries({ queryKey: ["overview"] });
                    setOpen(false);
                } catch (err) {
                    toast.error("Failed to create transaction");
                    console.error(err);
                }
            },
            [mutateAsync, form, queryClient, setOpen, type]
        );


        const handleAmountChange = useCallback(
            (e: React.ChangeEvent<HTMLInputElement>) => {
                const value = Number.parseFloat(e.target.value) || 0
                form.setValue("amount", value, { shouldValidate: true })
            },
            [form],
        )
        const handleCategoryChange = useCallback((value: string) => {
            form.setValue("category", value)
        }, [form])

        // Memoize computed values
        const title = useMemo(
            () => (
                <div className="flex items-center gap-3">
                    <div
                        className={cn(
                            "p-2 rounded-full ",
                            type === "income" ? "bg-green-100 text-green-700" : "bg-red-100 text-rose-700",
                        )}
                    >
                        <TransactionIcon type={type} />
                    </div>
                    <div>
                        <h2 className="text-xl font-semibold">
                            {mode === "create" ? "Create" : "Update"} {type === "income" ? "Income" : "Expense"}
                        </h2>
                        <p className="text-sm text-muted-foreground">
                            {mode === "create"
                                ? `Add a new ${type} transaction to your records`
                                : `Update your ${type} transaction details`}
                        </p>
                    </div>
                </div>
            ),
            [type, mode],
        )



        const footer = useMemo(
            () => (
                <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-4">
                    <Button variant="outline" onClick={handleClose} className="w-full sm:w-auto bg-transparent">
                        Cancel
                    </Button>
                    <Button
                        onClick={form.handleSubmit(onSubmit)}
                        disabled={form.formState.isSubmitting || isPending}
                        className={cn(
                            "w-full sm:w-auto text-white",
                            type === "income"
                                ? "bg-green-600 hover:bg-green-700 active:bg-green-800"
                                : "bg-rose-600 hover:bg-rose-700 active:bg-rose-800"
                        )}
                    >
                        {form.formState.isSubmitting ? "Processing..." : mode === "create" ? "Create Transaction" : "Save Changes"}
                    </Button>
                </div>
            ),
            [type, mode, onSubmit, handleClose, form, isPending],
        )
        // Watch amount for summary (optimized)
        const watchedAmount = form.watch("amount")
        const transaction = form.watch("category")



        return (
            <ResponsiveContent
                open={open}
                onOpenChange={setOpen}
                trigger={<div onClick={handleOpen}>{trigger}</div>}
                title={title}
                footer={footer}
            >
                <div className="space-y-6">
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                            <Separator />
                            {/* Amount Field */}
                            <FormField
                                control={form.control}
                                name="amount"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="flex items-center gap-2 text-base font-medium">
                                            <DollarSign className="h-4 w-4" />
                                            Amount
                                        </FormLabel>
                                        <FormControl>
                                            <div className="relative">
                                                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
                                                    $
                                                </span>
                                                <Input
                                                    {...field}
                                                    type="number"
                                                    step="0.01"
                                                    placeholder="0.00"
                                                    className="pl-8 text-lg font-medium h-12"
                                                    onChange={handleAmountChange}
                                                />
                                            </div>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            {/* Description Field */}
                            <FormField
                                control={form.control}
                                name="description"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="flex items-center gap-2 text-base font-medium">
                                            <FileText className="h-4 w-4" />
                                            Description
                                        </FormLabel>
                                        <FormControl>
                                            <Textarea
                                                {...field}
                                                placeholder="Enter transaction description..."
                                                className="resize-none"
                                                rows={3}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />


                            {/* Category Field */}
                            <FormField
                                control={form.control}
                                name="category"
                                render={({ }) => (
                                    <FormItem>
                                        <FormLabel className="flex items-center gap-2 text-base font-medium">
                                            <Tag className="h-4 w-4" />
                                            Category
                                        </FormLabel>
                                        <FormControl>
                                            <CategoryPicker
                                                type={type}
                                                onChange={handleCategoryChange}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            {/* Date Field */}
                            <FormField
                                control={form.control}
                                name="date"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="flex items-center gap-2 text-base font-medium">
                                            <CalendarIcon className="h-4 w-4" />
                                            Date
                                        </FormLabel>
                                        <Popover>
                                            <PopoverTrigger asChild>
                                                <FormControl>
                                                    <Button
                                                        variant="outline"
                                                        className={cn(
                                                            "w-full h-12 pl-3 text-left font-normal",
                                                            !field.value && "text-muted-foreground",
                                                        )}
                                                    >
                                                        {field.value ? format(field.value, "dd-MM-yyyy") : <span>Pick a date</span>}
                                                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                                    </Button>
                                                </FormControl>
                                            </PopoverTrigger>
                                            <PopoverContent className="w-auto p-0" align="start">
                                                <Calendar
                                                    mode="single"
                                                    selected={field.value}
                                                    onSelect={field.onChange}
                                                    disabled={(date) => date > new Date() || date < new Date("2000-01-01")}
                                                    initialFocus
                                                />
                                            </PopoverContent>
                                        </Popover>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            {/* Transaction Type Field (Hidden but controlled) */}
                            <FormField
                                control={form.control}
                                name="type"
                                render={({ field }) => <input type="hidden" {...field} value={type} />}
                            />
                        </form>
                    </Form>

                    {/* Summary Card */}
                    <TransactionSummary type={type} amount={watchedAmount} transaction={transaction} />
                </div>
            </ResponsiveContent>
        )
    },
)

TransactionAction.displayName = "TransactionAction"

export default TransactionAction
