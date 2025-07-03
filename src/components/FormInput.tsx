import { CreateTransactionSchemaType } from "@/schemas/transactionSchema"
import React from "react"
import { UseFormRegister } from "react-hook-form"

interface FormInputProps {
    label: string
    name: keyof CreateTransactionSchemaType
    type?: string
    placeholder?: string
    register: UseFormRegister<CreateTransactionSchemaType>
    error?: string
}

export const FormInput = ({ label, name, type = "text", placeholder, register, error }: FormInputProps) => (
    <div className="flex flex-col">
        <label htmlFor={name} className="mb-1 font-medium">{label}</label>
        <input
            id={name}
            type={type}
            placeholder={placeholder}
            {...register(name)}
            className={`border rounded px-3 py-2 ${error ? "border-red-500" : "border-gray-300"}`}
        />
        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
)
