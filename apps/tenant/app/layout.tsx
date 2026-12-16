import type { Metadata } from "next";
import { Kanit } from "next/font/google";
import "./globals.css";
import { cn } from "@repo/ui/lib/utils";
import { SidebarProvider } from "@repo/ui/components/shadcn-ui/sidebar";
import { AppShell } from "@repo/ui/shared/layouts/appShell";
import React from "react";
import { TenantSidebar } from "@/components/nav/tenant-sidebar";
import getCurrentUserProfile from "@repo/db/queries/user/get-current-user-profile";
import { createSupabaseServerClient } from "@repo/db/server";

const kanit = Kanit({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-kanit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Spokes Tenant Portal",
  description: "Tenant-facing portal for Spokes",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabase = await createSupabaseServerClient();
  const user = await getCurrentUserProfile(supabase);

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("h-full antialiased", kanit.variable)}
    >
      <body className="min-h-full flex flex-col ">
        <div className="bg-linear-to-tl from-primary/30 to-background">
          <SidebarProvider>
            <TenantSidebar user={user} />
            <AppShell>{children}</AppShell>
          </SidebarProvider>
        </div>
      </body>
    </html>
  );
}
