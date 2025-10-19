import type { Metadata } from 'next'
import { Be_Vietnam_Pro } from 'next/font/google'
import './globals.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

const beVietnamPro = Be_Vietnam_Pro({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin', 'vietnamese'],
  variable: '--font-be-vietnam-pro',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Bếp Cuốn Đà Nẵng - MICHELIN Selected Vietnamese Restaurant',
  description: 'Authentic Vietnamese cuisine in the heart of Da Nang. MICHELIN Selected restaurant offering traditional dishes with modern elegance.',
  keywords: 'Vietnamese restaurant, Da Nang dining, MICHELIN restaurant, Bếp Cuốn',
  openGraph: {
    title: 'Bếp Cuốn Đà Nẵng - MICHELIN Selected',
    description: 'Experience authentic Vietnamese cuisine at our MICHELIN Selected restaurant',
    type: 'website',
    locale: 'vi_VN',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Sanitize JSON-LD to prevent XSS
  const restaurantSchema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "name": "Bếp Cuốn Đà Nẵng",
    "image": "https://bepcuondanang.com/images/hero.jpg",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "31-33 Trần Bạch Đằng",
      "addressLocality": "Sơn Trà",
      "addressRegion": "Da Nang",
      "addressCountry": "VN"
    },
    "telephone": "+84 702 689 989",
    "servesCuisine": "Vietnamese Cuisine",
    "priceRange": "$$",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ],
        "opens": "10:30",
        "closes": "21:00"
      }
    ],
    "acceptsReservations": true,
    "hasMenu": "https://bepcuondanang.com/menu"
  }

  // Sanitize by replacing < with \u003c to prevent XSS
  const sanitizedSchema = JSON.stringify(restaurantSchema).replace(/</g, '\\u003c')

  return (
    <html lang="vi" className={beVietnamPro.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: sanitizedSchema }}
        />
      </head>
      <body className={`${beVietnamPro.className} antialiased bg-light-neutral text-charcoal-base`}>
        <Navbar/>
        {children}
        <Footer/>
      </body>
    </html>
  )
}