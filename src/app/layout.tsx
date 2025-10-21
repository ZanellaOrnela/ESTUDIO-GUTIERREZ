import type { Metadata } from 'next'
import Script from 'next/script'
import '../styles/globals.css'
import { Cinzel, Lato } from 'next/font/google'

const cinzel = Cinzel({ subsets: ['latin'], weight: ['400', '700'], display: 'swap' })
const lato = Lato({ subsets: ['latin'], weight: ['300', '400'], display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL('https://estudiojuridicogutierrez.com.ar'),
  title: {
    default: 'Estudio Jurídico Gutiérrez Martínez & Asociados | Defensa Legal Profesional',
    template: '%s | Estudio Jurídico Gutiérrez Martínez',
  },
  description: 'Defensa legal comprometida y humana en Córdoba. Penal, Violencia Familiar, Sucesorio, Familia, Laboral y Amparos. Primera consulta gratis.',
  alternates: {
    canonical: 'https://estudiojuridicogutierrez.com.ar',
  },
  openGraph: {
    type: 'website',
    url: 'https://estudiojuridicogutierrez.com.ar',
    siteName: 'Estudio Jurídico Gutiérrez Martínez & Asociados',
    title: 'Estudio Jurídico Gutiérrez Martínez & Asociados | Defensa Legal Profesional',
    description: 'Defensa legal comprometida y humana en Córdoba. Penal, Violencia Familiar, Sucesorio, Familia, Laboral y Amparos. Primera consulta gratis.',
    images: [
      {
        url: '/1677937796228.jpeg',
        width: 512,
        height: 512,
        alt: 'Dra. Luciana Gutiérrez - Abogada',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Estudio Jurídico Gutiérrez Martínez & Asociados | Defensa Legal Profesional',
    description: 'Defensa legal comprometida y humana en Córdoba. Penal, Violencia Familiar, Sucesorio, Familia, Laboral y Amparos. Primera consulta gratis.',
    images: ['/1677937796228.jpeg'],
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/1677937796228.jpeg',
  },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className={`${lato.className} text-white antialiased bg-black`}>
        <div className="[&_*:where(h1,h2,h3,h4,h5,h6)]:font-heading">
          <Script id="schema-localbusiness" type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'LegalService',
                name: 'Estudio Jurídico Gutiérrez Martínez & Asociados',
                description: 'Defensa legal comprometida y humana en Córdoba. Penal, Violencia Familiar, Sucesorio, Familia, Laboral y Amparos. Primera consulta gratis.',
                url: 'https://estudiojuridicogutierrez.com.ar',
                image: 'https://estudiojuridicogutierrez.com.ar/1677937796228.jpeg',
                logo: 'https://estudiojuridicogutierrez.com.ar/1677937796228.jpeg',
                telephone: '+54 9 3518 56-3278',
                email: 'ab.lucianamgutierrez@gmail.com',
                areaServed: ['Córdoba', 'Argentina'],
                address: {
                  '@type': 'PostalAddress',
                  streetAddress: 'Humberto Primo 630 Piso 8',
                  addressLocality: 'Capitalinas',
                  addressRegion: 'Córdoba',
                  addressCountry: 'AR',
                },
                geo: {
                  '@type': 'GeoCoordinates',
                  latitude: -31.4201,
                  longitude: -64.1881,
                },
                openingHoursSpecification: [
                  {
                    '@type': 'OpeningHoursSpecification',
                    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
                    opens: '09:00',
                    closes: '18:00',
                  },
                ],
                sameAs: ['https://linkedin.com/in/abogada-luciana-gutierrez-a44706219'],
                hasOfferCatalog: {
                  '@type': 'OfferCatalog',
                  name: 'Servicios legales',
                  itemListElement: [
                    {
                      '@type': 'Offer',
                      itemOffered: {
                        '@type': 'Service',
                        name: 'Derecho Penal',
                        description: 'Defendemos sus derechos y su libertad con estrategias procesales rigurosas.',
                      },
                    },
                    {
                      '@type': 'Offer',
                      itemOffered: {
                        '@type': 'Service',
                        name: 'Violencia Familiar',
                        description: 'Actuamos con urgencia y sensibilidad. Gestionamos medidas de protección y exclusión del hogar.',
                      },
                    },
                    {
                      '@type': 'Offer',
                      itemOffered: {
                        '@type': 'Service',
                        name: 'Derecho Sucesorio',
                        description: 'Protegemos el patrimonio y la voluntad de sus seres queridos.',
                      },
                    },
                    {
                      '@type': 'Offer',
                      itemOffered: {
                        '@type': 'Service',
                        name: 'Derecho de Familia',
                        description: 'Divorcios, régimen de comunicación, cuotas alimentarias y responsabilidad parental.',
                      },
                    },
                    {
                      '@type': 'Offer',
                      itemOffered: {
                        '@type': 'Service',
                        name: 'Derecho Laboral',
                        description: 'Defendemos los derechos del trabajador desde despidos injustificados hasta reclamos laborales.',
                      },
                    },
                    {
                      '@type': 'Offer',
                      itemOffered: {
                        '@type': 'Service',
                        name: 'Amparos',
                        description: 'Herramienta eficaz contra actos arbitrarios que vulneren sus derechos constitucionales.',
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


