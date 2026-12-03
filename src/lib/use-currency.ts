import { useEffect, useState } from "react";
import type { Currency } from "@/lib/listings";

const KEY = "legacy-locker-currency";
const EVENT = "ll-currency-change";
const VALID: Currency[] = ["GBP", "USD", "EUR"];

function readSaved(): Currency {
  if (typeof window === "undefined") return "GBP";
  const saved = window.localStorage.getItem(KEY) as Currency | null;
  return saved && VALID.includes(saved) ? saved : "GBP";
}

export function useCurrency(): [Currency, (c: Currency) => void] {
  const [currency, setCurrencyState] = useState<Currency>("GBP");

  useEffect(() => {
    setCurrencyState(readSaved());
    const sync = () => setCurrencyState(readSaved());
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const setCurrency = (next: Currency) => {
    window.localStorage.setItem(KEY, next);
    setCurrencyState(next);
    window.dispatchEvent(new Event(EVENT));
  };

  return [currency, setCurrency];
}
