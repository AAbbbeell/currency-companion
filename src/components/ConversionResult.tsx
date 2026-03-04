import { motion } from "framer-motion";
import { getCurrency } from "@/lib/currencies";

interface ConversionResultProps {
  amount: number;
  result: number;
  from: string;
  to: string;
  rate: number;
}

export function ConversionResult({ amount, result, from, to, rate }: ConversionResultProps) {
  const fromCurrency = getCurrency(from);
  const toCurrency = getCurrency(to);

  return (
    <motion.div
      key={`${from}-${to}-${amount}`}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="rounded-xl bg-accent/60 border border-accent p-6 space-y-3"
    >
      <p className="text-sm text-muted-foreground">
        {fromCurrency?.flag} {amount.toLocaleString()} {from} =
      </p>
      <p className="text-3xl md:text-4xl font-display font-bold text-foreground tracking-tight">
        {toCurrency?.flag}{" "}
        {result.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}{" "}
        <span className="text-xl text-muted-foreground font-medium">{to}</span>
      </p>
      <p className="text-xs text-muted-foreground">
        1 {from} = {rate.toFixed(6)} {to}
      </p>
    </motion.div>
  );
}
