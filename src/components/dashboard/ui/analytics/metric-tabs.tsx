"use client";

import NumberFlow, { NumberFlowGroup } from "@number-flow/react";
import { cn } from "@dub/utils";
import { formatIdrMinor } from "@/lib/kailopay/developer/format";
import type { DashboardAnalytics, MetricTab } from "@/lib/dashboard/analytics/types";

export type AnalyticsVolumeFormat = "usd-cents" | "idr-minor";

type Tab = {
  id: MetricTab;
  label: string;
  colorClassName: string;
};

const TABS: Tab[] = [
  {
    id: "volume",
    label: "Volume",
    colorClassName: "text-primary/50",
  },
  {
    id: "payments",
    label: "Payments",
    colorClassName: "text-violet-600/50",
  },
  {
    id: "successRate",
    label: "Success Rate",
    colorClassName: "text-teal-400/50",
  },
];

function formatVolumeTotal(value: number, volumeFormat: AnalyticsVolumeFormat) {
  if (volumeFormat === "idr-minor") {
    return formatIdrMinor(String(value));
  }
  return null;
}

export function MetricTabs({
  tab,
  totals,
  onSelectTab,
  volumeFormat = "usd-cents",
  volumeLabel,
  paymentsLabel,
}: {
  tab: MetricTab;
  totals: DashboardAnalytics["totals"];
  onSelectTab: (id: MetricTab) => void;
  volumeFormat?: AnalyticsVolumeFormat;
  volumeLabel?: string;
  paymentsLabel?: string;
}) {
  const tabs = TABS.map((item) => ({
    ...item,
    label:
      item.id === "volume"
        ? (volumeLabel ?? item.label)
        : item.id === "payments"
          ? (paymentsLabel ?? item.label)
          : item.label,
  }));

  return (
    <div className="grid w-full grid-cols-3 divide-x divide-neutral-200 overflow-y-hidden">
      <NumberFlowGroup>
        {tabs.map(({ id, label, colorClassName }) => (
          <div key={id} className="relative z-0">
            <button
              type="button"
              className={cn(
                "border-box relative block h-full min-w-[110px] w-full flex-none px-4 py-3 text-left sm:px-5 sm:py-4",
                "transition-colors hover:bg-neutral-50 focus:outline-none active:bg-neutral-100",
                "ring-inset ring-neutral-500 focus-visible:ring-1",
                tab === id && "bg-neutral-50/80",
              )}
              onClick={() => onSelectTab(id)}
            >
              <div
                className={cn(
                  "absolute bottom-0 left-0 h-0.5 w-full bg-neutral-950 transition-transform duration-100",
                  tab !== id && "translate-y-[3px]",
                )}
              />

              <div className="flex items-center gap-2 text-[12px] text-neutral-500">
                <div
                  className={cn(
                    "h-1.5 w-1.5 rounded-full bg-current",
                    colorClassName,
                  )}
                />
                <span>{label}</span>
              </div>
              <div className="mt-1 flex h-8 items-center">
                {id === "volume" && volumeFormat === "idr-minor" ? (
                  <span className="text-lg font-semibold tracking-tight text-neutral-950 sm:text-xl">
                    {formatVolumeTotal(totals.volume, volumeFormat)}
                  </span>
                ) : (
                  <NumberFlow
                    value={id === "volume" ? totals.volume : totals[id]}
                    className="text-lg font-semibold tracking-tight text-neutral-950 sm:text-xl"
                    format={
                      id === "volume"
                        ? {
                            style: "currency",
                            currency: "USD",
                            trailingZeroDisplay: "stripIfInteger",
                          }
                        : id === "successRate"
                          ? {
                              style: "decimal",
                              maximumFractionDigits: 1,
                              minimumFractionDigits: 1,
                            }
                          : {
                              notation:
                                totals[id] > 999999 ? "compact" : "standard",
                            }
                    }
                    suffix={id === "successRate" ? "%" : undefined}
                  />
                )}
              </div>
            </button>
          </div>
        ))}
      </NumberFlowGroup>
    </div>
  );
}
