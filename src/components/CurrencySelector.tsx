import { currencies, type Currency } from "@/lib/currencies";
import { cn } from "@/lib/utils";

interface CurrencySelectorProps {
  value: string;
  onChange: (code: string) => void;
  label: string;
}

export function CurrencySelector({ value, onChange, label }: CurrencySelectorProps) {
  const selected = currencies.find((c) => c.code === value);

  return (
    <div className="space-y-2">
      <label className="text-xs font-medium tracking-wider uppercase text-muted-foreground">
        {label}
      </label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn(
            "w-full appearance-none rounded-lg border border-input bg-surface-elevated px-4 py-3 pl-12 pr-10",
            "text-sm font-medium text-foreground",
            "focus:outline-none focus:ring-2 focus:ring-ring/50 focus:border-primary",
            "transition-all duration-200 cursor-pointer"
          )}
        >
          {currencies.map((c) => (
            <option key={c.code} value={c.code}>
              {c.flag} {c.code} — {c.name}
            </option>
          ))}
        </select>
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg pointer-events-none">
          {selected?.flag}
        </span>
        <svg
          className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  );
}
