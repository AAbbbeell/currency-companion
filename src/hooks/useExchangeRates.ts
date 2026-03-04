import { useQuery } from "@tanstack/react-query";
import { fetchExchangeRates } from "@/lib/exchange-api";

export function useExchangeRates(base: string) {
  return useQuery({
    queryKey: ["exchangeRates", base],
    queryFn: () => fetchExchangeRates(base),
    staleTime: 5 * 60 * 1000,
    refetchInterval: 10 * 60 * 1000,
  });
}
