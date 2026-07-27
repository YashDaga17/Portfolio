import type { Metadata } from "next"
import "./globals.css"
import { getAssetPath } from "@/lib/config"

export const metadata: Metadata = {
  title: "Yash Daga | Software Developer",
  description: "Software Developer focused on React, Next.js, TypeScript, REST APIs, Azure, and polished product interfaces.",
  icons: {
    icon: getAssetPath("/favicon.svg"),
    shortcut: getAssetPath("/favicon.svg"),
    apple: getAssetPath("/favicon.svg"),
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" type="image/svg+xml" href={getAssetPath("/favicon.svg")} />
        <link rel="alternate icon" href={getAssetPath("/favicon.svg")} />
        <link rel="mask-icon" href={getAssetPath("/favicon.svg")} color="#22c55e" />
      </head>
      <body className="min-h-screen bg-black font-sans text-white">
        {children}
      </body>
    </html>
  )
}
