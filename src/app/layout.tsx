import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Link Manager - Your Links in Bio",
  description: "Minimalist link-in-bio service for creators, freelancers, and businesses",
  keywords: ["link in bio", "linktree alternative", "social links", "bio links"],
  authors: [{ name: "Link Manager" }],
  openGraph: {
    title: "Link Manager - Your Links in Bio",
    description: "Minimalist link-in-bio service for creators, freelancers, and businesses",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
