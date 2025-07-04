import ResponsiveContent from '@/components/ResponsiveContent';
import { Button } from '@/components/ui/button';
import { FormControl, FormDescription, FormField, FormItem, FormLabel } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { CreateCategorySchema, CreateCategorySchemaType } from '@/schemas/categoriesSchema';
import { TransactionType } from '@/types/transactionType';
import { zodResolver } from '@hookform/resolvers/zod';
import { CircleOffIcon, Loader2Icon, PlusIcon } from 'lucide-react';
import React, { useCallback, useState } from 'react';
import { Form, useForm } from 'react-hook-form';
import { z } from 'zod';
import data from '@emoji-mart/data'
import Picker from '@emoji-mart/react'
import { useIsMobile } from '@/hooks/use-mobile';
import { DialogClose } from '@/components/ui/dialog';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { CreateCategory } from '../../_actions/category';
import { Category } from '@/generated/prisma';
import { toast } from 'sonner';
import { useTheme } from 'next-themes';

interface CategoryActionProps {
    type: TransactionType;
    successCallback: (category: Category) => void;
}

const CategoryAction = ({ type, successCallback }: CategoryActionProps) => {
    const theme = useTheme()
    const isMobile = useIsMobile()
    const [open, setOpen] = useState(false);

    const form = useForm<z.infer<typeof CreateCategorySchema>>({
        resolver: zodResolver(CreateCategorySchema),
        defaultValues: {
            name: '',
            type,
        },
    });



    const queryClient = useQueryClient()

    const { mutate, isPending } = useMutation({
        mutationFn: CreateCategory,
        onSuccess: async (data: Category) => {
            form.reset({
                name: "",
                icon: "",
                type,
            });

            toast.success(`category ${data.name} created successfully`, {
                id: "create-category"
            });
            successCallback(data)
            await queryClient.invalidateQueries({
                queryKey: ["categories"]
            });
            setOpen((prev) => !prev)
        },
        onError: () => {
            toast.error("something went wrong", {
                id: "create-category"
            })
        }
    })

    const onSubmit = useCallback((data: CreateCategorySchemaType) => {
        toast.loading("Creating category...", {
            id: "create-category"
        });
        mutate(data)
    }, [mutate]);

    return (
        <ResponsiveContent
            open={open}
            onOpenChange={setOpen}
            title={
                <p>
                    Create
                    <span className={cn("ml-1", type === "income" ? "text-green-600" : "text-rose-600")}>
                        {type}
                    </span> category
                </p>
            }
            description={<p className="text-muted-foreground">Categories are used to group transactions</p>}
            trigger={
                <Button className='m-1' onClick={() => setOpen(true)} variant="outline">
                    <PlusIcon size={16} className="mr-2" /> Create new
                </Button>
            }
            footer={
                <div className="flex justify-end flex-col-reverse md:flex-row items-center gap-2">
                    <DialogClose asChild>
                        <Button
                            className='w-full'
                            type='button'
                            variant='secondary'
                            onClick={() => form.reset()}
                        >
                            Cancel
                        </Button>
                    </DialogClose>
                    <Button
                        disabled={isPending}
                        onClick={form.handleSubmit(onSubmit)}
                        className='w-full'
                        type="submit"
                        form="category-form"
                    >
                        {!isPending ? "Create" : <Loader2Icon size={8} className='animate-spin' />}
                    </Button>
                </div>
            }
        >
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Name</FormLabel>
                                <FormControl>
                                    <Input placeholder='Category' {...field} />
                                </FormControl>
                                <FormDescription>
                                    This is how your category will appear in the app
                                </FormDescription>
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="icon"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Icon</FormLabel>
                                <FormControl>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <Button variant={"outline"} className='h-full w-full '>
                                                {form.watch("icon") ? (
                                                    <div className='flex flex-col items-center gap-2'>
                                                        <span role='img' className="text-5xl">{field.value}</span>
                                                        <p className='text-xs text-muted-foreground'>
                                                            Click to Change
                                                        </p>
                                                    </div>
                                                ) : (<>
                                                    <div className='flex flex-col items-center gap-2'>
                                                        <CircleOffIcon className='size-10 text-muted-foreground' />
                                                        <p className='text-xs text-muted-foreground'>
                                                            Click to Select
                                                        </p>
                                                    </div>

                                                </>)}
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent side={isMobile ? "top" : "right"} align="center" className='w-full'>
                                            <Picker
                                                theme={theme.resolvedTheme}
                                                data={data}
                                                onEmojiSelect={(emoji: { native: string }) => field.onChange(emoji.native)}
                                            />
                                        </PopoverContent>

                                    </Popover>
                                </FormControl>
                                <FormDescription>
                                    This is how your category will appear in the app
                                </FormDescription>
                            </FormItem>
                        )}
                    />
                </form>
            </Form>
        </ResponsiveContent>
    );
};

export default CategoryAction;
