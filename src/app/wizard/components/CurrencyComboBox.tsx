"use client"

import { useCallback, useEffect, useState } from "react"
import { Check, ChevronsUpDown, DollarSign } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { useMutation, useQuery } from "@tanstack/react-query"
import { UserSettings } from "@/generated/prisma"
import { UpdateUserCurrency } from "../_actions/userSettings"
import { toast } from "sonner"
import { currencies, Currency } from "@/types/currencies"

const CurrencyComboBox = () => {
    const [open, setOpen] = useState(false)
    const [selectedCurrency, setSelectedCurrency] = useState<Currency | null>(null)
    const userSettings = useQuery<UserSettings>({
        queryKey: ["userSetting"],
        queryFn: () => fetch("api/user-setting").then((res) => res.json())
    })

    useEffect(() => {
        if (!userSettings) return;
        const userCurrency = currencies.find(
            (currency) => currency.currency === userSettings?.data?.currency
        )
        if (userCurrency) setSelectedCurrency(userCurrency)
    }, [userSettings])

    const mutation = useMutation({
        mutationFn: UpdateUserCurrency,
        onSuccess: () => {
            toast.success("Currency update successfully", {
                id: "update-currency"
            });

            userSettings.refetch();
        },
        onError: (error) => {
            console.log(error)
            toast.error("Something went wrong", {
                id: "update-currency"
            })
        }
    })

    const selectOption = useCallback((value: Currency | null) => {
        if (!value) {
            toast.error("Please select a currency")
            return;
        }
        toast.loading("Updating currency...", {
            id: "update-currency"
        });
        mutation.mutate(value.currency)
    }, [mutation])

    return (
        <>
            <div className="w-full">
                <Popover open={open} onOpenChange={setOpen}>
                    <PopoverTrigger asChild>
                        <Button
                            variant="outline"
                            role="combobox"
                            aria-expanded={open}
                            className="w-full justify-between bg-transparent"
                            disabled={mutation.isPending}
                        >
                            <div className="flex items-center gap-2">
                                <span className="text-lg">{selectedCurrency?.flag}</span>
                                <span className="font-medium">{selectedCurrency?.currency}</span>
                                <span className="text-muted-foreground">{selectedCurrency?.symbol}</span>
                            </div>
                            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-full p-0" align="start">
                        <Command>
                            <CommandInput placeholder="Search currency..." />
                            <CommandList className="w-full">
                                <CommandEmpty>No currency found.</CommandEmpty>
                                <CommandGroup heading="All Currencies">
                                    {currencies.slice(0, 8).map((currency) => (
                                        <CommandItem
                                            key={currency.currency}
                                            value={`${currency.currency} ${currency.name}`}
                                            onSelect={() => {
                                                selectOption(currency)
                                                setSelectedCurrency(currency)
                                                setOpen(false)
                                            }}
                                        >
                                            <div className="flex items-center gap-2 flex-1">
                                                <span className="text-lg">{currency.flag}</span>
                                                <div className="flex flex-col">
                                                    <span className="font-medium">{currency.currency}</span>
                                                    <span className="text-xs text-white">{currency.name}</span>
                                                </div>
                                                <span className="ml-auto text-white">{currency.symbol}</span>
                                            </div>
                                            <Check
                                                className={cn(
                                                    "ml-2 h-4 w-4",
                                                    selectedCurrency?.currency === currency.currency ? "opacity-100" : "opacity-0",
                                                )}
                                            />
                                        </CommandItem>
                                    ))}
                                </CommandGroup>

                            </CommandList>
                        </Command>
                    </PopoverContent>
                </Popover>

                {/* Display selected currency info */}
                <div className="mt-4 p-3 bg-muted rounded-lg">
                    <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1">
                            <DollarSign className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm font-medium">Selected Currency:</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <span className="text-2xl">{selectedCurrency?.flag}</span>
                            <div className="font-semibold">{selectedCurrency?.name}</div>
                        </div>
                        <div className="text-sm text-muted-foreground">
                            {selectedCurrency?.currency} • {selectedCurrency?.symbol}
                        </div>
                    </div>
                </div>
            </div>

        </>

    )
}

export default CurrencyComboBox
