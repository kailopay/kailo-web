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
    <div className="fixed inset-0 z-[80] flex items-start justify-center bg-[rgba(15,15,20,0.42)] px-4 pt-[16vh]">
      <button
        type="button"
        aria-label="Close search"
        className="absolute inset-0 cursor-default"
        onClick={() => setOpen(false)}
      />
      <Command
        shouldFilter={false}
        className="linear-command relative z-10 w-full max-w-[640px] overflow-hidden rounded-xl border border-[#e6e6e6] bg-white shadow-[0_12px_40px_rgba(15,15,20,0.12)]"
        label="Search dashboard"
      >
        <div className="flex items-center gap-3 border-b border-neutral-200 px-4">
          <Search className="size-4 text-neutral-400" />
          <Command.Input
            autoFocus
            value={query}
            onValueChange={setQuery}
            placeholder="Search pages…"
            className="h-12 w-full border-0 bg-transparent text-[15px] text-neutral-950 shadow-none outline-none ring-0 placeholder:text-neutral-400 focus:border-0 focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0"
          />
          <kbd className="hidden h-5 min-w-5 rounded border border-neutral-200 bg-neutral-50 px-1 text-[11px] font-medium leading-5 text-neutral-500 sm:inline">
            Esc
          </kbd>
        </div>
        <Command.List className="max-h-80 overflow-y-auto p-1.5">
          {filteredItems.length === 0 ? (
            <div className="px-3 py-8 text-center text-[13px] text-neutral-500">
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
                    className="flex h-10 cursor-pointer items-center gap-2.5 rounded-md px-2 text-[13px] text-neutral-700 aria-selected:bg-neutral-100 aria-selected:text-neutral-950"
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
