"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { ThemeProvider as NextThemesProvider } from "next-themes";

import { SessionProvider } from "@/features/auth/session";
import { ChamaProvider } from "@/features/chamas/ChamaContext";
import { PortalShader } from "@/components/visuals/PortalShader";

function AppFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const showShader =
    pathname === "/" || pathname === "/login" || pathname === "/register";

  return (
    <div className={showShader ? "portal-shell portal-shell-branded" : "portal-shell"}>
      {showShader ? <PortalShader /> : null}
      <div className="portal-content">{children}</div>
    </div>
  );
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="dark" forcedTheme="dark" enableSystem={false}>
      <SessionProvider>
        <ChamaProvider>
          <AppFrame>{children}</AppFrame>
        </ChamaProvider>
      </SessionProvider>
    </NextThemesProvider>
  );
}