import { useEffect, useState } from "react";
import type { Currency } from "@/lib/listings";

const KEY = "legacy-locker-currency";
const VALID: Currency[] = ["GBP", "USD", "EUR"];

export function useCurrency(): [Currency, (c: Currency) => void] {
  const [currency, setCurrencyState] = useState<Currency>("GBP");

  useEffect(() => {
    const saved = window.localStorage.getItem(KEY) as Currency | null;
    if (saved && VALID.includes(saved)) setCurrencyState(saved);
  }, []);

  const setCurrency = (next: Currency) => {
    setCurrencyState(next);
    window.localStorage.setItem(KEY, next);
  };

  return [currency, setCurrency];
}
