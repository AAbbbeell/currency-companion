import { getCurrency, currencies } from "@/lib/currencies";

interface PopularRatesProps {
  base: string;
  rates: Record<string, number>;
}

const POPULAR = ["NGN", "USD", "EUR", "GBP", "JPY", "AUD", "CAD", "CHF", "CNY"];

export function PopularRates({ base, rates }: PopularRatesProps) {
  const display = POPULAR.filter((c) => c !== base).slice(0, 6);

  return (
    <div className="space-y-3">
      <h3 className="text-xs font-medium tracking-wider uppercase text-muted-foreground">
        Popular rates for 1 {base}
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {display.map((code) => {
          const c = getCurrency(code);
          const rate = rates[code];
          if (!c || !rate) return null;
          return (
            <div
              key={code}
              className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2.5 text-sm"
            >
              <span className="text-lg">{c.flag}</span>
              <div className="min-w-0">
                <span className="font-medium text-foreground">{c.code}</span>
                <span className="ml-2 text-muted-foreground">
                  {rate.toLocaleString(undefined, { maximumFractionDigits: 4 })}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

