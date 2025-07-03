import { Button } from '@/components/ui/button';
import { Command, CommandInput } from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Category } from '@/generated/prisma';
import { TransactionType } from '@/types/transactionType';
import { useQuery } from '@tanstack/react-query';
import React, { useState } from 'react';

interface CategoryPickerProps {
    type: TransactionType;
}

const CategoryPicker = ({ type }: CategoryPickerProps) => {
    const [open, setOpen] = useState(false)
    const [value, setValue] = useState("")

    const categoriesQuery = useQuery<Category[]>({
        queryKey: ["categories", type],
        queryFn: () => fetch(`api/categories?type=${type}`).then((res) => res.json())
    })

    const selectedCategory = categoriesQuery.data?.find(
        (category: Category) => category.name === value
    )


    return (
        <>
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <Button
                        variant={"outline"}
                        role='combobox'
                        aria-expanded={open}
                        className='w-full justify-between'>
                        {selectedCategory ?
                            <CategoryRow category={selectedCategory} /> : "Select Category"
                        }
                    </Button>
                </PopoverTrigger>
                <PopoverContent className='w-full p-0'>
                    <Command onSubmit={e => e.preventDefault()}>
                        <CommandInput placeholder='Search category...' />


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