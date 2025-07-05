import { Currencies } from "@/constants";

export function DateToUTCDate(date: Date) {
  return new Date(
    Date.UTC(
      date.getFullYear(),
      date.getMonth(),
      date.getDate(),
      date.getHours(),
      date.getMinutes(),
      date.getSeconds(),
      date.getMilliseconds()
    )
  ).toISOString();
}

export function GetFormatForCurrency(currency: string) {
  const locale =
    Currencies.find((c) => c.currency === currency)?.locale || "en-US";
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
  });
}
