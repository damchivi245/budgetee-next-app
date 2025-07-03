/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import type React from "react";

import { useCallback, useMemo } from "react";
import { useForm, type UseFormProps, type FieldValues } from "react-hook-form";

export function useOptimizedForm<T extends FieldValues>(
  props: UseFormProps<T>
) {
  const form = useForm<T>({
    ...props,
    mode: "onChange", // Optimize validation timing
  });

  // Memoized form methods to prevent unnecessary re-renders
  const optimizedMethods = useMemo(
    () => ({
      handleSubmit: form.handleSubmit,
      reset: form.reset,
      setValue: form.setValue,
      getValues: form.getValues,
      watch: form.watch,
      formState: form.formState,
      control: form.control,
      register: form.register,
    }),
    [form]
  );

  // Optimized field change handler
  const createFieldChangeHandler = useCallback(
    <K extends import("react-hook-form").Path<T>>(
        fieldName: K,
        transform?: (value: any) => import("react-hook-form").PathValue<T, K>
      ) =>
      (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = transform
          ? transform(e.target.value)
          : (e.target.value as import("react-hook-form").PathValue<T, K>);
        form.setValue(fieldName, value, { shouldValidate: true });
      },
    [form]
  );

  return {
    ...optimizedMethods,
    createFieldChangeHandler,
  };
}
