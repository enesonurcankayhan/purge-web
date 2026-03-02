import type { Metadata, Viewport } from 'next'
import { Josefin_Sans } from 'next/font/google'
import './globals.css'

const josefinSans = Josefin_Sans({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: 'Purge - Ephemeral Social Media',
  description: 'No profiles to curate, no old photos to hide. Just you. By midnight, it\'s all history.',
  keywords: ['social media', 'ephemeral', 'privacy', 'temporary content', 'authentic', 'midnight reset', 'no digital footprint'],
  openGraph: {
    title: 'Purge - Ephemeral Social Media',
    description: 'No profiles to curate, no old photos to hide. Just you. By midnight, it\'s all history.',
    type: 'website',
    siteName: 'Purge',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Purge - Ephemeral Social Media',
    description: 'No profiles to curate, no old photos to hide. Just you. By midnight, it\'s all history.',
  },
}

export const viewport: Viewport = {
  themeColor: '#FF6B35',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={josefinSans.className}>{children}</body>
    </html>
  )
}
