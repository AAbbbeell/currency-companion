import { motion } from "framer-motion";
import { ArrowUpDown, RefreshCw } from "lucide-react";
import { CurrencySelector } from "@/components/CurrencySelector";
import { AmountInput } from "@/components/AmountInput";
import { ConversionResult } from "@/components/ConversionResult";
import { getCurrency } from "@/lib/currencies";
import { Button } from "@/components/ui/button";

interface ConversionFormProps {
  amount: string;
  from: string;
  to: string;
  result: {
    converted: number;
    rate: number;
  } | null;
  isLoading: boolean;
  error: Error | null;
  onAmountChange: (amount: string) => void;
  onFromChange: (currency: string) => void;
  onToChange: (currency: string) => void;
  onSwap: () => void;
  onRetry: () => void;
}

export function ConversionForm({
  amount,
  from,
  to,
  result,
  isLoading,
  error,
  onAmountChange,
  onFromChange,
  onToChange,
  onSwap,
  onRetry,
}: ConversionFormProps) {
  const fromCurrency = getCurrency(from);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="glass-card rounded-2xl p-6 md:p-8 space-y-6 glow-ring"
    >
      {/* Amount */}
      <AmountInput
        value={amount}
        onChange={onAmountChange}
        symbol={fromCurrency?.symbol ?? "$"}
      />

      {/* Currency selectors + swap */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 items-end">
        <CurrencySelector value={from} onChange={onFromChange} label="From" />
        <Button
          variant="outline"
          size="icon"
          onClick={onSwap}
          className="rounded-full self-end mb-0.5 mx-auto md:mx-0"
          aria-label="Swap currencies"
        >
          <ArrowUpDown className="h-4 w-4" />
        </Button>
        <CurrencySelector value={to} onChange={onToChange} label="To" />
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
          <Button variant="ghost" size="sm" onClick={onRetry} className="mt-2">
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
  );
}
