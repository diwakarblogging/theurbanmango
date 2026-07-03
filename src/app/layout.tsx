import type { Metadata } from "next"
import { playfair, inter } from "@/lib/fonts"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { FloatingButtons } from "@/components/common/floating-buttons"
import { BackToTop } from "@/components/common/back-to-top"
import "./globals.css"

export const metadata: Metadata = {
  title: {
    default: "The Urban Mango | Luxury Boutique Hotel in Jaipur",
    template: "%s | The Urban Mango",
  },
  description:
    "Experience luxury hospitality in the heart of Jaipur. The Urban Mango offers premium boutique accommodation with modern amenities, warm hospitality, and authentic Rajasthani culture in Bani Park.",
  keywords: [
    "The Urban Mango",
    "Jaipur Hotel",
    "Boutique Hotel Jaipur",
    "Luxury Accommodation Jaipur",
    "Bani Park Hotel",
    "Pink City Hotel",
    "Rajasthan Boutique Stay",
    "Jaipur Travel",
  ],
  openGraph: {
    title: "The Urban Mango | Luxury Boutique Hotel in Jaipur",
    description:
      "Experience luxury hospitality in the heart of Jaipur. Premium boutique accommodation with modern amenities and authentic Rajasthani culture.",
    type: "website",
    locale: "en_US",
    siteName: "The Urban Mango",
    url: "https://www.theurbanmango.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Urban Mango | Luxury Boutique Hotel in Jaipur",
    description:
      "Experience luxury hospitality in the heart of Jaipur. Premium boutique accommodation with modern amenities and authentic Rajasthani culture.",
  },
  robots: {
    index: true,
    follow: true,
  },
  metadataBase: new URL("https://www.theurbanmango.com"),
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased dark`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingButtons />
        <BackToTop />
      </body>
    </html>
  )
}
