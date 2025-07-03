import { currencies } from "@/types/currencies";
import { z } from "zod";

export const UpdateUserCurrencySchema = z.object({
  currency: z.custom((value) => {
    const found = currencies.some((c) => c.currency === value);

    if (!found) {
      throw new Error(`Invalid currency: ${value}`);
    }

    return value;
  }),
});
