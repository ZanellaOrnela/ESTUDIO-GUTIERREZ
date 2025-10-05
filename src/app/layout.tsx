import type { Metadata } from 'next'
import Script from 'next/script'
import '../styles/globals.css'
import { Cinzel, Lato } from 'next/font/google'

const cinzel = Cinzel({ subsets: ['latin'], weight: ['400', '700'], display: 'swap' })
const lato = Lato({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL('https://estudiojuridicomazzeo.com.ar'),
  title: {
    default: 'Estudio Jurídico Mazzeo | Laboral, Civil y Comercial',
    template: '%s | Estudio Jurídico Mazzeo',
  },
  description: 'Soluciones legales en CABA y Buenos Aires. Primera consulta gratis. Laboral, civil y comercial.',
  alternates: {
    canonical: 'https://estudiojuridicomazzeo.com.ar',
  },
  openGraph: {
    type: 'website',
    url: 'https://estudiojuridicomazzeo.com.ar',
    siteName: 'Estudio Jurídico Mazzeo',
    title: 'Estudio Jurídico Mazzeo | Laboral, Civil y Comercial',
    description: 'Soluciones legales en CABA y Buenos Aires. Primera consulta gratis. Laboral, civil y comercial.',
    images: [
      {
        url: '/ChatGPT Image Oct 5, 2025, 03_05_30 PM.png',
        width: 512,
        height: 512,
        alt: 'Estudio Jurídico Mazzeo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Estudio Jurídico Mazzeo | Laboral, Civil y Comercial',
    description: 'Soluciones legales en CABA y Buenos Aires. Primera consulta gratis. Laboral, civil y comercial.',
    images: ['/ChatGPT Image Oct 5, 2025, 03_05_30 PM.png'],
  },
  icons: {
    icon: '/ChatGPT Image Oct 5, 2025, 03_05_30 PM.png',
    shortcut: '/ChatGPT Image Oct 5, 2025, 03_05_30 PM.png',
    apple: '/ChatGPT Image Oct 5, 2025, 03_05_30 PM.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className={`${lato.className} text-slate-800 antialiased bg-white`}>
        <div className="[&_*:where(h1,h2,h3,h4,h5,h6)]:font-heading">
          <Script id="schema-localbusiness" type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'LegalService',
                name: 'Estudio Jurídico Mazzeo',
                description: 'Soluciones legales en CABA y Buenos Aires. Laboral, civil y comercial. Primera consulta gratis.',
                url: 'https://estudiojuridicomazzeo.com.ar',
                image: 'https://estudiojuridicomazzeo.com.ar/ChatGPT Image Oct 5, 2025, 03_05_30 PM.png',
                logo: 'https://estudiojuridicomazzeo.com.ar/ChatGPT Image Oct 5, 2025, 03_05_30 PM.png',
                telephone: '+54 9 11 4493-8686',
                email: 'estudiojuridicomazzeo@yahoo.com.ar',
                areaServed: ['CABA', 'Buenos Aires'],
                address: {
                  '@type': 'PostalAddress',
                  addressLocality: 'Ciudad Autónoma de Buenos Aires',
                  addressRegion: 'Buenos Aires',
                  addressCountry: 'AR',
                },
                geo: {
                  '@type': 'GeoCoordinates',
                  latitude: -34.6037,
                  longitude: -58.3816,
                },
                openingHoursSpecification: [
                  {
                    '@type': 'OpeningHoursSpecification',
                    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
                    opens: '09:00',
                    closes: '18:00',
                  },
                ],
                sameAs: [],
                hasOfferCatalog: {
                  '@type': 'OfferCatalog',
                  name: 'Servicios legales',
                  itemListElement: [
                    {
                      '@type': 'Offer',
                      itemOffered: {
                        '@type': 'Service',
                        name: 'Derecho Laboral',
                        description: 'Conflictos individuales y colectivos, despidos, indemnizaciones y representación administrativa y judicial.',
                      },
                    },
                    {
                      '@type': 'Offer',
                      itemOffered: {
                        '@type': 'Service',
                        name: 'Derecho Civil',
                        description: 'Contratos, sucesiones, daños y perjuicios, familia y estrategias preventivas.',
                      },
                    },
                    {
                      '@type': 'Offer',
                      itemOffered: {
                        '@type': 'Service',
                        name: 'Derecho Comercial',
                        description: 'Sociedades, contratos comerciales, cobranzas, recupero de créditos, concursos y quiebras.',
                      },
                    },
                  ],
                },
              }),
            }}
          />
          {children}
        </div>
      </body>
    </html>
  )
}


