import { InfoTooltip } from "@dub/ui";
import { cn } from "@dub/utils";
import type { ReactNode } from "react";

type SettingsSectionProps = {
  title: ReactNode;
  description: string;
  titleTooltip?: string;
  children: ReactNode;
  helpText?: ReactNode;
  action?: ReactNode;
  className?: string;
  bodyClassName?: string;
};

export function SettingsSection({
  title,
  description,
  titleTooltip,
  children,
  helpText,
  action,
  className,
  bodyClassName,
}: SettingsSectionProps) {
  const hasFooter = Boolean(helpText || action);

  return (
    <section className={cn("rounded-lg border border-neutral-200 bg-white", className)}>
      <div className={cn("relative flex flex-col space-y-5 p-5", bodyClassName)}>
        <div className="flex flex-col space-y-1">
          <div className="flex items-center gap-1.5">
            <h2 className="text-[15px] font-semibold">{title}</h2>
            {titleTooltip ? <InfoTooltip content={titleTooltip} /> : null}
          </div>
          <p className="text-sm text-neutral-500">{description}</p>
        </div>
        {children}
      </div>

      {hasFooter ? (
        <div className="flex flex-col items-start justify-between gap-4 rounded-b-lg border-t border-neutral-200 bg-neutral-50 px-5 py-3 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
          {helpText ? (
            typeof helpText === "string" ? (
              <p className="text-sm text-neutral-500">{helpText}</p>
            ) : (
              helpText
            )
          ) : (
            <span />
          )}
          {action ? <div className="w-fit shrink-0">{action}</div> : null}
        </div>
      ) : null}
    </section>
  );
}
