"use client";

import { isNavItemActive } from "@/lib/dashboard/navigation/dashboard-nav";
import {
  ArrowsOppositeDirectionX,
  BookOpen,
  Gauge6,
  InvoiceDollar,
  Key,
  MoneyBill2,
  User,
  Webhook,
} from "./icons";
import { SidebarNav, type SidebarNavGroup } from "./sidebar-nav";

function getNavGroups(): SidebarNavGroup[] {
  return [
    {
      label: "Workspace",
      items: [
        {
          name: "Overview",
          icon: Gauge6,
          href: "/dashboard",
          isActive: (pathname, href) => isNavItemActive(pathname, href),
        },
        {
          name: "Orders",
          icon: ArrowsOppositeDirectionX,
          href: "/dashboard/developers/orders",
          isActive: (pathname, href) => isNavItemActive(pathname, href),
        },
        {
          name: "Revenue",
          icon: InvoiceDollar,
          href: "/dashboard/developers/revenue",
          isActive: (pathname, href) => isNavItemActive(pathname, href),
        },
      ],
    },
    {
      label: "Developers",
      items: [
        {
          name: "API Keys",
          icon: Key,
          href: "/dashboard/developers/api-keys",
          isActive: (pathname, href) => isNavItemActive(pathname, href),
        },
        {
          name: "Wallets",
          icon: MoneyBill2,
          href: "/dashboard/developers/wallets",
          isActive: (pathname, href) => isNavItemActive(pathname, href),
        },
        {
          name: "Webhooks",
          icon: Webhook,
          href: "/dashboard/developers/webhooks",
          isActive: (pathname, href) => isNavItemActive(pathname, href),
        },
        {
          name: "Documentation",
          icon: BookOpen,
          href: "/dashboard/developers/documentation",
          isActive: (pathname, href) => isNavItemActive(pathname, href),
        },
      ],
    },
    {
      label: "Account",
      items: [
        {
          name: "Profile",
          icon: User,
          href: "/dashboard/settings/profile",
          isActive: (pathname, href) => isNavItemActive(pathname, href),
        },
      ],
    },
  ];
}

export function DashboardSidebarNav() {
  return <SidebarNav groups={getNavGroups()} />;
}
