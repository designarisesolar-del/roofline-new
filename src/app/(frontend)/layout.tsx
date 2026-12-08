import './globals.css'
import { Bricolage_Grotesque, Public_Sans } from 'next/font/google'
import { BRAND } from '@/lib/brand'
const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--f-display' })
const body = Public_Sans({ subsets: ['latin'], variable: '--f-body' })
export const metadata = { title: `${BRAND.name}: ${BRAND.tagline}`, description: BRAND.description }
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" className={`${display.variable} ${body.variable}`}>
      <body>
        {children}
        <footer className="foot"><div className="wrap">
          {BRAND.name} is an independent directory. Retailer details come from public NETCC and Solar Victoria lists.
        </div></footer>
      </body>
    </html>
  )
}
