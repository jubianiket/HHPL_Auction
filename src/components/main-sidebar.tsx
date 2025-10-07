
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, Gavel, LogOut, Shield, UserCog } from "lucide-react";

import {
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { HhplLogo } from "./icons";

const menuItems = [
  { href: "/admin", label: "Admin", icon: UserCog },
  { href: "/auctioneer", label: "Auctioneer", icon: Gavel },
  { href: "/bidder", label: "Team Manager", icon: Shield },
  { href: "/results", label: "Results", icon: BarChart3 },
];

export function MainSidebar() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <HhplLogo className="h-8 w-8 text-primary" />
          <div className="flex flex-col">
            <h2 className="text-lg font-semibold tracking-tight text-primary">
              HHPL Maestro
            </h2>
            <p className="text-xs text-muted-foreground">
              Auction Control
            </p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href}>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  tooltip={{
                    children: item.label,
                  }}
                  asChild
                >
                  <div>
                    <item.icon />
                    <span>{item.label}</span>
                  </div>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <Link href="/login">
              <SidebarMenuButton
                tooltip={{
                  children: "Logout",
                }}
                asChild
              >
                <div>
                  <LogOut />
                  <span>Logout</span>
                </div>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </>
  );
}
