export interface ExchangeRateResponse {
  base: string;
  rates: Record<string, number>;
  date: string;
}

const CACHE_KEY = "exchange_rates_cache";
const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes

interface CacheEntry {
  data: ExchangeRateResponse;
  timestamp: number;
}

function getCachedRates(base: string): ExchangeRateResponse | null {
  try {
    const raw = sessionStorage.getItem(`${CACHE_KEY}_${base}`);
    if (!raw) return null;
    const entry: CacheEntry = JSON.parse(raw);
    if (Date.now() - entry.timestamp < CACHE_DURATION) return entry.data;
    sessionStorage.removeItem(`${CACHE_KEY}_${base}`);
  } catch {}
  return null;
}

function setCachedRates(base: string, data: ExchangeRateResponse) {
  try {
    sessionStorage.setItem(
      `${CACHE_KEY}_${base}`,
      JSON.stringify({ data, timestamp: Date.now() })
    );
  } catch {}
}

export async function fetchExchangeRates(base: string): Promise<ExchangeRateResponse> {
  const cached = getCachedRates(base);
  if (cached) return cached;

  const res = await fetch(
    `https://api.exchangerate-api.com/v4/latest/${base}`
  );
  if (!res.ok) throw new Error("Failed to fetch exchange rates");
  const json = await res.json();

  const data: ExchangeRateResponse = {
    base: json.base,
    rates: json.rates,
    date: json.date,
  };

  setCachedRates(base, data);
  return data;
}

export function convertAmount(
  amount: number,
  rates: Record<string, number>,
  from: string,
  to: string
): number {
  if (from === to) return amount;
  const rate = rates[to];
  if (!rate) throw new Error(`No rate found for ${to}`);
  return amount * rate;
}
