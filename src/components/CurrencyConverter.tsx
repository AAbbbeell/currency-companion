import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageTitle } from "@/components/PageTitle";
import { ConversionForm } from "@/components/ConversionForm";
import { PopularRates } from "@/components/PopularRates";
import { RefreshButton } from "@/components/RefreshButton";
import { useExchangeRates } from "@/hooks/useExchangeRates";
import { useTheme } from "@/hooks/useTheme";
import { convertAmount } from "@/lib/exchange-api";

export default function CurrencyConverter() {
  const [amount, setAmount] = useState("1000");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("EUR");
  const { isDark, toggle } = useTheme();

  const { data, isLoading, error, refetch, isFetching } = useExchangeRates(from);

  const result = useMemo(() => {
    if (!data?.rates || !amount) return null;
    const num = parseFloat(amount);
    if (isNaN(num) || num < 0) return null;
    return {
      converted: convertAmount(num, data.rates, from, to),
      rate: data.rates[to] ?? 0,
    };
  }, [data, amount, from, to]);

  const swap = () => {
    setFrom(to);
    setTo(from);
  };

  return (
    <div className="min-h-screen bg-background transition-colors duration-300 flex flex-col">
      <Header isDark={isDark} onToggleTheme={toggle} />

      <main className="container mx-auto px-4 py-8 md:py-16 max-w-3xl flex-1">
        <PageTitle />

        <ConversionForm
          amount={amount}
          from={from}
          to={to}
          result={result}
          isLoading={isLoading}
          error={error}
          onAmountChange={setAmount}
          onFromChange={setFrom}
          onToChange={setTo}
          onSwap={swap}
          onRetry={refetch}
        />

        {/* Popular Rates */}
        {data?.rates && !error && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8"
          >
            <PopularRates base={from} rates={data.rates} />
          </motion.div>
        )}

        <RefreshButton 
          lastUpdated={data?.date} 
          isFetching={isFetching} 
          onRefresh={refetch}
        />
      </main>

      <Footer />
    </div>
  );
}
