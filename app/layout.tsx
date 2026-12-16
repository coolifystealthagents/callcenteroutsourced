import { AcrClient } from './acr-client'
import Script from 'next/script'
import './globals.css'
import './redesign.css'
import './refresh.css';
import "./site-chrome-fixes.css";

import type { Metadata } from 'next'
import SkipLink from './SkipLink'

export const metadata: Metadata = {
  metadataBase: new URL('https://callcenteroutsourced.com'),
  title: { default: 'Call Center Outsourced | Coverage planning guides', template: '%s | Call Center Outsourced' },
  description: 'Independent guides for outsourced call center coverage, scripts, onboarding, quality assurance, reporting, and provider questions.',
  openGraph: {
    title: 'Call Center Outsourced',
    description: 'Practical outsourced call center planning guides for business teams.',
    url: 'https://callcenteroutsourced.com',
    siteName: 'Call Center Outsourced',
    type: 'website',
    images: [{ url: '/index-heroes/services-control-room.svg', width: 1200, height: 800, alt: 'Call center queue and workflow control room' }],
  },
  twitter: { card: 'summary_large_image', images: ['/index-heroes/services-control-room.svg'] },
  icons: {
    icon: '/logo.svg',
    shortcut: '/logo.svg',
    apple: '/logo.svg',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en">
    <body>
      {/* The client skip-link resolves the actual page-owned main element. */}
      <SkipLink />
      {children}
      <AcrClient />
      <Script id="acr-tracker-config" strategy="beforeInteractive">{`window.ACR_TRACKER_CONFIG={siteId:'call-center-outsourced',endpoint:'/ingest/track',debug:false,funnelSteps:[{path:'/contact-us',step:1,label:'Form Page',event:'funnel_form_page'},{path:'/contact',step:1,label:'Form Page',event:'funnel_form_page'},{path:'/thank-you',step:2,label:'Form Submitted',event:'funnel_form_submitted'},{path:'/thanks-whats-next',step:3,label:'Booking Confirmed',event:'funnel_booking_confirmed'}]};`}</Script>
      <Script src="https://acrtracking.stealthagents.us/v1/tracker.js" strategy="afterInteractive" />
      <Script
        id="databull-analytics"
        src="https://databull.stealthagents.us/js/script.js"
        data-website-id="dc_fdtkykwzzjxukb"
        data-domain="callcenteroutsourced.com"
        strategy="afterInteractive"
      />
    <PostCoverAssets /></body>
  </html>
}

import PostCoverAssets from "./PostCoverAssets";
