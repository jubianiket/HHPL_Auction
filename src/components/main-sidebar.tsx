
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BarChart3, Gavel, LogOut, Shield, UserCog } from "lucide-react";
import { useEffect } from "react";

import {
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { HhplLogo } from "./icons";
import { useAuth } from "@/lib/auth-context";
import { useUser } from "@/lib/hooks/use-user";

interface MenuItem {
  href: string;
  label: string;
  icon: React.ComponentType;
}

const menuItems: MenuItem[] = [
  { href: "/admin", label: "Admin", icon: UserCog },
  { href: "/auctioneer", label: "Auctioneer", icon: Gavel },
  { href: "/bidder", label: "Team Manager", icon: Shield },
  { href: "/results", label: "Results", icon: BarChart3 },
  { href: "/players", label: "Players", icon: BarChart3 },
];

export function MainSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user: authUser, signOut } = useAuth();
  const { user, loading } = useUser();

  // Get user role from DB-backed hook (useUser reads public.user_roles)
  const userRole = user?.role || (authUser?.user_metadata as any)?.role || "Team Manager";

  // Determine visible menu items based on role
  const visibleMenuItems = (() => {
    if (!user && !authUser) return [];
    if (loading) return [];
    if (userRole === "Admin") return menuItems;
    if (userRole === "Auctioneer") return menuItems.filter((i) => i.label === "Auctioneer");
    if (userRole === "Team Manager") return menuItems.filter((i) => i.label === "Team Manager");
    return menuItems.filter((i) => i.label === "Team Manager");
  })();

  // No need for redirect logic here as it's handled in layout

  const handleLogout = async () => {
    try {
      await signOut();
      router.push("/login");
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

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
              {userRole}
            </p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarMenu>
          {visibleMenuItems.map((item) => (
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
            <SidebarMenuButton
              onClick={handleLogout}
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
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </>
  );
}
