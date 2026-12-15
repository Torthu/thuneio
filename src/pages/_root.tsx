import type { ReactNode } from "react";
import { ErrorBoundary } from "waku/router/client";
import { savedThemeScript } from "@/components";

export default async function RootElement({ children }: { children: ReactNode }) {
  return (
    <ErrorBoundary>
      {/* savedThemeScript sets data-theme before React hydrates. */}
      <html lang="en" suppressHydrationWarning>
        <head>
          <meta charSet="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <link rel="icon" href="/favicon.ico" />
          <script dangerouslySetInnerHTML={{ __html: savedThemeScript }} />
        </head>
        <body className="bg-jui-surface text-jui-fg">{children}</body>
      </html>
    </ErrorBoundary>
  );
}
