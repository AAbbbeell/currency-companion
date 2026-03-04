import { cn } from "@/lib/utils";

interface AmountInputProps {
  value: string;
  onChange: (val: string) => void;
  symbol: string;
}

export function AmountInput({ value, onChange, symbol }: AmountInputProps) {
  return (
    <div className="space-y-2">
      <label className="text-xs font-medium tracking-wider uppercase text-muted-foreground">
        Amount
      </label>
      <div className="relative">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">
          {symbol}
        </span>
        <input
          type="number"
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="0.00"
          min="0"
          className={cn(
            "w-full rounded-lg border border-input bg-surface-elevated px-4 py-3 pl-10",
            "text-lg font-display font-semibold text-foreground",
            "focus:outline-none focus:ring-2 focus:ring-ring/50 focus:border-primary",
            "transition-all duration-200",
            "placeholder:text-muted-foreground/50"
          )}
        />
      </div>
    </div>
  );
}
