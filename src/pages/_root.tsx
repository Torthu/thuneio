import type { ReactNode } from "react";
import { ErrorBoundary } from "waku/router/client";

export default async function RootElement({ children }: { children: ReactNode }) {
  return (
    <ErrorBoundary>
      <html lang="en">
        <head>
          <meta charSet="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <link rel="icon" href="/favicon.ico" />
        </head>
        <body className="bg-jui-surface text-jui-fg">
          {children}
        </body>
      </html>
    </ErrorBoundary>
  );
}
