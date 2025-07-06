import { Button } from '@/components/ui/button';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Category } from '@/generated/prisma';
import { TransactionType } from '@/types/transactionType';
import { useQuery } from '@tanstack/react-query';
import React, { useCallback, useEffect, useState } from 'react';
import CategoryAction from './CategoryAction';
import { CheckIcon, ChevronsUpDownIcon } from 'lucide-react';

interface CategoryPickerProps {
    type: TransactionType;
    onChange: (value: string) => void;
}

const CategoryPicker = ({ type, onChange }: CategoryPickerProps) => {
    const [open, setOpen] = useState(false)
    const [value, setValue] = useState("")

    useEffect(() => {
        if (!value) return;
        onChange(value)
    }, [onChange, value])

    const categoriesQuery = useQuery<Category[]>({
        queryKey: ["categories", type],
        queryFn: () => fetch(`api/categories?type=${type}`).then((res) => res.json())
    })

    const selectedCategory = categoriesQuery.data?.find(
        (category: Category) => category.name === value
    )

    const successCallback = useCallback((category: Category) => {
        setValue(category.name)
        setOpen((prev) => !prev)
    }, [setValue, setOpen])

    return (
        <>
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <Button
                        variant={"outline"}
                        role='combobox'
                        aria-expanded={open}
                        className='w-full justify-between '>
                        {selectedCategory ?
                            <CategoryRow category={selectedCategory} /> : "Select Category"
                        }
                        <ChevronsUpDownIcon className='ml-2 size-4 shrink-0 opacity-50' />
                    </Button>

                </PopoverTrigger>
                <PopoverContent className='w-full p-0'>
                    <Command onSubmit={e => e.preventDefault()}>
                        <CommandInput placeholder='Search category...' />
                        <CategoryAction successCallback={successCallback} type={type} />
                        <CommandEmpty>
                            <p>Category not found</p>
                            <p className="text-xs text-muted-foreground">
                                Tip: create a new category
                            </p>
                        </CommandEmpty>
                        <CommandGroup>
                            <CommandList>
                                {categoriesQuery.data && categoriesQuery.data.map((category: Category) => (
                                    <CommandItem key={category.name}
                                        onSelect={() => {
                                            setValue(category.name);
                                            setOpen((prev) => !prev)
                                        }}
                                    >
                                        <CategoryRow category={category} />
                                        <CheckIcon className={`opacity-0 ${value === category.name && "opacity-100"}`} size={4} />
                                    </CommandItem>
                                ))}
                            </CommandList>
                        </CommandGroup>
                    </Command>
                </PopoverContent>
            </Popover>
        </>
    )

};

export default CategoryPicker;

function CategoryRow({ category }: { category: Category }) {
    return (
        <div className='flex items-center gap-2'>
            <span role='img' className="">{category.icon}</span>
            <span className="">{category.name}</span>

        </div>
    )
}