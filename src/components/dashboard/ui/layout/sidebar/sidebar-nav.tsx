"use client";

import { Icon } from "@dub/ui";
import { cn } from "@dub/utils";
import { Search } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CSSProperties, ReactNode, useMemo } from "react";
import { Logo } from "@/components/dashboard/shared/logo";
import { useDashboardCommandMenu } from "../dashboard-command-menu";
import { OrgDropdown } from "./org-dropdown";

export type NavItemCommon = {
  name: string;
  href: `/${string}`;
  exact?: boolean;
  isActive?: (pathname: string, href: string) => boolean;
  badge?: ReactNode;
  locked?: boolean;
};

export type NavItemType = NavItemCommon & {
  icon: Icon;
  submenuId?: string;
};

export type SidebarNavGroup = {
  label?: string;
  items: NavItemType[];
};

export type SidebarSubmenu = {
  id: string;
  title: string;
  backHref?: string;
  items: NavItemType[];
};

const SIDEBAR_WIDTH = 232;

export function SidebarNav({
  groups,
  mainItems,
}: {
  groups?: SidebarNavGroup[];
  mainItems?: NavItemType[];
  submenus?: Record<string, SidebarSubmenu>;
  activeSubmenu?: string | null;
  bottom?: ReactNode;
}) {
  const resolvedGroups =
    groups ??
    (mainItems
      ? [
          {
            items: mainItems,
          },
        ]
      : []);

  return (
    <div
      className="h-full w-[var(--sidebar-width)] bg-[#f4f4f5]"
      style={
        {
          "--sidebar-width": `${SIDEBAR_WIDTH}px`,
        } as CSSProperties
      }
    >
      <nav className="flex size-full flex-col">
        <div className="flex h-12 shrink-0 items-center gap-2 px-3">
          <Link
            href="/dashboard"
            className="flex min-w-0 items-center gap-2 rounded-md px-1 py-1 outline-none focus-visible:ring-2 focus-visible:ring-neutral-400/60"
          >
            <Logo className="h-5 w-auto" />
          </Link>
        </div>

        <div className="px-2 pb-2">
          <SidebarSearchButton />
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-2 pb-3">
          {resolvedGroups.map((group, index) => (
            <div key={group.label ?? index} className={cn(index > 0 && "mt-4")}>
              {group.label ? (
                <p className="mb-1 px-2 text-[11px] font-medium uppercase tracking-[0.08em] text-neutral-400">
                  {group.label}
                </p>
              ) : null}
              <div className="flex flex-col gap-0.5">
                {group.items.map((item) => (
                  <NavItem key={item.name} item={item} />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="shrink-0 border-t border-neutral-200/80 px-2 py-2">
          <OrgDropdown placement="sidebar-bottom" />
        </div>
      </nav>
    </div>
  );
}

function SidebarSearchButton() {
  const { setOpen } = useDashboardCommandMenu();

  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      className="flex h-8 w-full items-center gap-2 rounded-md border border-neutral-200 bg-white px-2 text-left text-[13px] text-neutral-500 shadow-[0_1px_0_rgba(15,15,20,0.02)] outline-none transition-colors hover:border-neutral-300 hover:text-neutral-700 focus-visible:ring-2 focus-visible:ring-neutral-400/50"
    >
      <Search className="size-3.5" />
      <span className="flex-1">Search</span>
      <kbd className="hidden rounded border border-neutral-200 bg-neutral-50 px-1 py-px text-[10px] font-medium text-neutral-400 sm:inline">
        ⌘K
      </kbd>
    </button>
  );
}

function NavItem({ item }: { item: NavItemType }) {
  const { name, href, exact, isActive: customIsActive, locked, icon: ItemIcon } =
    item;
  const pathname = usePathname();

  const isActive = useMemo(() => {
    if (customIsActive) {
      return customIsActive(pathname, href);
    }

    const hrefWithoutQuery = href.split("?")[0];
    return exact
      ? pathname === hrefWithoutQuery
      : pathname.startsWith(hrefWithoutQuery);
  }, [pathname, href, exact, customIsActive]);

  return (
    <Link
      href={locked ? "#" : href}
      data-active={isActive}
      className={cn(
        "group flex h-8 items-center justify-between rounded-md px-2 text-[13px] leading-none transition-colors",
        "outline-none focus-visible:ring-2 focus-visible:ring-neutral-400/50",
        isActive
          ? "bg-white font-medium text-neutral-950 shadow-[0_0_0_1px_rgba(15,15,20,0.04)]"
          : locked
            ? "cursor-not-allowed text-neutral-400"
            : "text-neutral-600 hover:bg-white/70 hover:text-neutral-900",
      )}
      aria-disabled={locked}
    >
      <span className="flex items-center gap-2">
        <ItemIcon
          className={cn(
            "size-4",
            isActive ? "text-neutral-800" : "text-neutral-400 group-hover:text-neutral-600",
          )}
        />
        {name}
      </span>
      {item.badge ? (
        <span className="rounded bg-neutral-200/80 px-1.5 py-0.5 text-[10px] font-medium text-neutral-600">
          {item.badge}
        </span>
      ) : null}
    </Link>
  );
}
