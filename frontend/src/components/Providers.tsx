"use client"

import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { Toaster }                           from "react-hot-toast"
import { useState }                          from "react"

export default function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: { queries: { retry: 1, staleTime: 5 * 60 * 1000 } }
  }))

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <Toaster
        position="top-right"
        toastOptions={{
          className:  "text-sm",
          duration:   3000,
          style:      { borderRadius: "12px", padding: "12px 16px" },
          success:    { iconTheme: { primary: "#0ea5e9", secondary: "#fff" } },
        }}
      />
    </QueryClientProvider>
  )
}