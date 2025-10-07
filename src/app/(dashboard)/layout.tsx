"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { MainSidebar } from "@/components/main-sidebar";
import { SidebarProvider, Sidebar, SidebarInset } from "@/components/ui/sidebar";
import { useAuth } from "@/lib/auth-context";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Only check if user is authenticated
    if (!user) {
      router.push("/login");
      return;
    }
  }, [user, router]);

  if (!user) return null;

  return (
    <SidebarProvider>
      <Sidebar>
        <MainSidebar />
      </Sidebar>
      <SidebarInset>
        <main className="min-h-screen w-full p-4 md:p-6 lg:p-8">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
