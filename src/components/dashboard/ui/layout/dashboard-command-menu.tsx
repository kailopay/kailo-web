"use client";

import { dashboardNav } from "@/lib/dashboard/navigation/dashboard-nav";
import { Command } from "cmdk";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type DashboardCommandMenuContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

const DashboardCommandMenuContext =
  createContext<DashboardCommandMenuContextValue | null>(null);

export function DashboardCommandMenuProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((current) => !current);
        return;
      }

      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const value = useMemo(() => ({ open, setOpen }), [open]);

  return (
    <DashboardCommandMenuContext.Provider value={value}>
      {children}
      <DashboardCommandMenu />
    </DashboardCommandMenuContext.Provider>
  );
}

export function useDashboardCommandMenu() {
  const context = useContext(DashboardCommandMenuContext);
  if (!context) {
    throw new Error("useDashboardCommandMenu must be used within DashboardCommandMenuProvider");
  }
  return context;
}

function DashboardCommandMenu() {
  const { open } = useDashboardCommandMenu();

  if (!open) {
    return null;
  }

  return <DashboardCommandMenuDialog />;
}

function DashboardCommandMenuDialog() {
  const router = useRouter();
  const { setOpen } = useDashboardCommandMenu();
  const [query, setQuery] = useState("");

  const goTo = useCallback(
    (href: string) => {
      setOpen(false);
      router.push(href);
    },
    [router, setOpen],
  );

  const filteredItems = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) {
      return dashboardNav;
    }

    return dashboardNav.filter((item) =>
      `${item.title} ${item.url}`.toLowerCase().includes(needle),
    );
  }, [query]);

  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center bg-black/25 px-4 pt-[18vh]">
      <button
        type="button"
        aria-label="Close search"
        className="absolute inset-0 cursor-default"
        onClick={() => setOpen(false)}
      />
      <Command
        shouldFilter={false}
        className="relative z-10 w-full max-w-lg overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-[0_16px_48px_rgba(15,15,20,0.16)]"
        label="Search dashboard"
      >
        <div className="flex items-center gap-2 border-b border-neutral-200 px-3">
          <Search className="size-4 text-neutral-400" />
          <Command.Input
            autoFocus
            value={query}
            onValueChange={setQuery}
            placeholder="Search pages…"
            className="h-11 w-full bg-transparent text-sm text-neutral-900 outline-none placeholder:text-neutral-400"
          />
          <kbd className="hidden rounded border border-neutral-200 bg-neutral-50 px-1.5 py-0.5 text-[10px] font-medium text-neutral-500 sm:inline">
            Esc
          </kbd>
        </div>
        <Command.List className="max-h-80 overflow-y-auto p-1.5">
          {filteredItems.length === 0 ? (
            <div className="px-3 py-8 text-center text-sm text-neutral-500">
              No matching pages.
            </div>
          ) : (
            <Command.Group
              heading="Dashboard"
              className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wide [&_[cmdk-group-heading]]:text-neutral-400"
            >
              {filteredItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Command.Item
                    key={item.url}
                    value={item.title}
                    onSelect={() => goTo(item.url)}
                    className="flex cursor-pointer items-center gap-2.5 rounded-md px-2 py-2 text-sm text-neutral-700 aria-selected:bg-neutral-100 aria-selected:text-neutral-950"
                  >
                    <Icon className="size-4 text-neutral-500" />
                    {item.title}
                  </Command.Item>
                );
              })}
            </Command.Group>
          )}
        </Command.List>
      </Command>
    </div>
  );
}
