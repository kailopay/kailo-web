"use client";

import { InfoTooltip } from "@dub/ui";
import { cn } from "@dub/utils";
import { ChevronLeft, Search } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";
import { DashboardEnvironmentPills } from "../dashboard-environment-pills";
import { useDashboardCommandMenu } from "../dashboard-command-menu";
import { PageWidthWrapper } from "../page-width-wrapper";
import { NavButton } from "./nav-button";

export type PageContentHeaderProps = {
  title?: ReactNode;
  titleInfo?: ReactNode | { title: string; href?: string };
  titleBackHref?: string;
  controls?: ReactNode;
  headerContent?: ReactNode;
};

export function PageContentHeader({
  title,
  titleInfo,
  titleBackHref,
  controls,
  headerContent,
}: PageContentHeaderProps) {
  const { setOpen } = useDashboardCommandMenu();

  const finalTitleInfo =
    titleInfo && typeof titleInfo === "object" && "title" in titleInfo ? (
      <InfoTooltip
        content={
          titleInfo.href
            ? `${titleInfo.title} [Learn more](${titleInfo.href})`
            : titleInfo.title
        }
      />
    ) : (
      titleInfo
    );

  const hasHeaderContent = !!(title || controls || headerContent);

  return (
    <div className={cn("border-neutral-200/80", hasHeaderContent && "border-b")}>
      <PageWidthWrapper>
        <div
          className={cn(
            "flex min-h-12 items-center justify-between gap-3 py-2",
            hasHeaderContent ? "sm:min-h-12" : "sm:min-h-0 sm:py-0",
          )}
        >
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <NavButton />
            {title && (
              <div className="flex min-w-0 items-center gap-2">
                {titleBackHref && (
                  <Link
                    href={titleBackHref}
                    className="rounded-md p-1 text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900"
                  >
                    <ChevronLeft className="size-4" />
                  </Link>
                )}
                <h1 className="min-w-0 truncate font-heading text-[15px] font-semibold leading-6 tracking-[-0.01em] text-neutral-950">
                  {title}
                </h1>
                {finalTitleInfo}
              </div>
            )}
            <DashboardEnvironmentPills />
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Search"
              className="flex h-8 items-center gap-2 rounded-md border border-neutral-200 bg-white px-2.5 text-[13px] text-neutral-500 outline-none transition-colors hover:border-neutral-300 hover:text-neutral-800 focus-visible:ring-2 focus-visible:ring-neutral-400/50"
            >
              <Search className="size-3.5" />
              <span className="hidden md:inline">Search</span>
              <kbd className="hidden rounded border border-neutral-200 bg-neutral-50 px-1 py-px text-[10px] font-medium text-neutral-400 md:inline">
                ⌘K
              </kbd>
            </button>
            {controls}
          </div>
        </div>
        {headerContent && <div className="pb-3 pt-1">{headerContent}</div>}
      </PageWidthWrapper>
    </div>
  );
}
