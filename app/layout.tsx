import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'APEX LEASING | Lease Beyond Limits',
  description: 'Premium performance cars. Flexible leasing. Unlimited experience.',
  keywords: 'luxury car leasing, performance vehicles, lease concierge, BMW, Porsche',
  openGraph: {
    title: 'APEX LEASING | Lease Beyond Limits',
    description: 'Premium performance car leasing concierge service',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#030507" />
      </head>
      <body>
        {children}
      </body>
    </html>
  )
}
