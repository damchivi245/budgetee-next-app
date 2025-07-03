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

interface TransactionActionProps {
    trigger: React.ReactNode
    type: TransactionType
    mode?: "create" | "update"
    initialData?: CreateTransactionSchemaType | UpdateTransactionSchemaType
    onSubmit?: (data: CreateTransactionSchemaType) => void | Promise<void>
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



const TransactionSummary = memo(({ type, amount }: { type: TransactionType; amount: number }) => {
    const formattedAmount = useMemo(
        () =>
            new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD",
                minimumFractionDigits: 2,
            }).format(amount || 0),
        [amount],
    )

    const amountColorClass = useMemo(() => (type === "income" ? "text-green-600" : "text-red-600"), [type])

    return (
        <div className="bg-muted/50 rounded-lg p-4 space-y-2">
            <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">Transaction Summary</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">Type:</span>
                    <div className="font-medium capitalize">{type}</div>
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
    ({ trigger, type, mode = "create", initialData, onSubmit: onSubmitProp }) => {
        const [open, setOpen] = useState(false)

        // Memoize default values to prevent form recreation
        const defaultValues = useMemo(
            () => ({
                amount: initialData?.amount || 0,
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
                try {
                    if (onSubmitProp) {
                        await onSubmitProp(data)
                    } else {
                        console.log("Submitted:", data)
                    }
                    handleClose()
                } catch (error) {
                    console.error("Submission error:", error)
                }
            },
            [onSubmitProp, handleClose],
        )

        const handleAmountChange = useCallback(
            (e: React.ChangeEvent<HTMLInputElement>) => {
                const value = Number.parseFloat(e.target.value) || 0
                form.setValue("amount", value, { shouldValidate: true })
            },
            [form],
        )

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
                        disabled={form.formState.isSubmitting}
                        className={cn(
                            "w-full sm:w-auto text-white",
                            type === "income" ? "bg-green-600 hover:bg-green-700" : "bg-rose-600 hover:bg-rose-700",
                        )}
                    >
                        {form.formState.isSubmitting ? "Processing..." : mode === "create" ? "Create Transaction" : "Save Changes"}
                    </Button>
                </div>
            ),
            [type, mode, onSubmit, handleClose, form],
        )



        // Watch amount for summary (optimized)
        const watchedAmount = form.watch("amount")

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
                                            <CategoryPicker type={type} />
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
                                                    disabled={(date) => date > new Date() || date < new Date("1900-01-01")}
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
                    <TransactionSummary type={type} amount={watchedAmount} />
                </div>
            </ResponsiveContent>
        )
    },
)

TransactionAction.displayName = "TransactionAction"

export default TransactionAction
