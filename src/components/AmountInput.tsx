import { cn } from "@/lib/utils";

interface AmountInputProps {
  value: string;
  onChange: (val: string) => void;
  symbol: string;
}

export function AmountInput({ value, onChange, symbol }: AmountInputProps) {
  // Format the display value with commas
  const formatWithCommas = (val: string) => {
    if (!val) return "";
    
    // Handle decimal point at the end (while typing)
    const endsWithDot = val.endsWith(".");
    
    // Split into integer and decimal parts
    const parts = val.split(".");
    const integerPart = parts[0];
    const decimalPart = parts[1];
    
    // Format integer part with commas
    const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    
    // Reconstruct the number
    if (endsWithDot) {
      return formattedInteger + ".";
    } else if (decimalPart !== undefined) {
      return formattedInteger + "." + decimalPart;
    }
    return formattedInteger;
  };

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/,/g, ""); // Remove existing commas
    
    // Allow empty string, digits, and one decimal point
    if (raw === "" || /^\d*\.?\d*$/.test(raw)) {
      onChange(raw);
    }
  };

  // Display value with commas
  const displayValue = value ? formatWithCommas(value) : "";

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
          type="text"
          inputMode="decimal"
          value={displayValue}
          onChange={handleChange}
          placeholder="0.00"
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
