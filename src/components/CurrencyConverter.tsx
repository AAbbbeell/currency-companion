import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowUpDown, Sun, Moon, RefreshCw } from "lucide-react";
import { CurrencySelector } from "@/components/CurrencySelector";
import { AmountInput } from "@/components/AmountInput";
import { ConversionResult } from "@/components/ConversionResult";
import { PopularRates } from "@/components/PopularRates";
import { useExchangeRates } from "@/hooks/useExchangeRates";
import { useTheme } from "@/hooks/useTheme";
import { convertAmount } from "@/lib/exchange-api";
import { getCurrency } from "@/lib/currencies";
import { Button } from "@/components/ui/button";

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

  const fromCurrency = getCurrency(from);

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-md sticky top-0 z-10">
        <div className="container mx-auto flex items-center justify-between px-4 py-4 max-w-3xl">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-display font-bold text-sm">AB</span>
            </div>
            <h1 className="font-display font-bold text-lg text-foreground">AB Converter</h1>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggle}
            className="rounded-full"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
        </div>
      </header>

      {/* Main */}
      <main className="container mx-auto px-4 py-8 md:py-16 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2 tracking-tight">
            Convert Currency
          </h2>
          <p className="text-muted-foreground">
            Real-time exchange rates, updated every 10 minutes
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass-card rounded-2xl p-6 md:p-8 space-y-6 glow-ring"
        >
          {/* Amount */}
          <AmountInput
            value={amount}
            onChange={setAmount}
            symbol={fromCurrency?.symbol ?? "$"}
          />

          {/* Currency selectors + swap */}
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 items-end">
            <CurrencySelector value={from} onChange={setFrom} label="From" />
            <Button
              variant="outline"
              size="icon"
              onClick={swap}
              className="rounded-full self-end mb-0.5 mx-auto md:mx-0"
            >
              <ArrowUpDown className="h-4 w-4" />
            </Button>
            <CurrencySelector value={to} onChange={setTo} label="To" />
          </div>

          {/* Result */}
          {isLoading && (
            <div className="flex items-center justify-center py-8 gap-2 text-muted-foreground">
              <RefreshCw className="h-4 w-4 animate-spin" />
              <span className="text-sm">Fetching rates...</span>
            </div>
          )}

          {error && (
            <div className="rounded-lg bg-destructive/10 border border-destructive/20 p-4 text-center">
              <p className="text-sm text-destructive">Failed to fetch exchange rates.</p>
              <Button variant="ghost" size="sm" onClick={() => refetch()} className="mt-2">
                Retry
              </Button>
            </div>
          )}

          {result && !isLoading && !error && (
            <ConversionResult
              amount={parseFloat(amount)}
              result={result.converted}
              from={from}
              to={to}
              rate={result.rate}
            />
          )}
        </motion.div>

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

        {/* Refresh indicator */}
        <div className="mt-6 text-center">
          <button
            onClick={() => refetch()}
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <RefreshCw className={`h-3 w-3 ${isFetching ? "animate-spin" : ""}`} />
            {data?.date ? `Last updated: ${data.date}` : "Refresh rates"}
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 mt-auto">
        <div className="container mx-auto px-4 py-6 max-w-3xl">
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} AB Converter. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
