import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'NouchiX (SecRed Knowledge Inc.) — Cryptographic Proof for Defense Systems & Autonomous AI',
  description: 'SecRed Knowledge Inc. (d/b/a NouchiX): SDVOSB-eligible defense & AI security company. Makers of KTOS-MCP (souhimbou.ai), KHEPRA Sovereign Defense Visual Studio (adinkhepra.com), and MCP-ML (mcpml.dev).',
  keywords: 'NouchiX, SecRed Knowledge Inc, KTOS-MCP, MCP-ML, KHEPRA Sovereign Defense Visual Studio, CMMC 2.0 Level 2, DISA STIG, STIGViewer Partner, ML-DSA-87, FIPS 204, FIPS 203, OSCAL 1.2.3, SDVOSB, Defense Industrial Base',
  authors: [{ name: 'SecRed Knowledge Inc. d/b/a NouchiX', url: 'https://www.nouchix.com' }],
  metadataBase: new URL('https://www.nouchix.com'),
  alternates: {
    canonical: 'https://www.nouchix.com',
  },
  openGraph: {
    title: 'NouchiX (SecRed Knowledge Inc.) — Cryptographic Proof for Defense & AI',
    description: 'Featured STIGViewer Partner. 120 verified KTOS-MCP tools, 2,700+ GHCR open-core pulls, 19,943 DISA STIG mappings, and FIPS 204 ML-DSA-87 evidence DAGs.',
    url: 'https://www.nouchix.com',
    siteName: 'NouchiX · SecRed Knowledge Inc.',
    type: 'website',
    images: [
      {
        url: '/khepra-launch-poster.jpg',
        width: 1200,
        height: 630,
        alt: 'NouchiX — SecRed Knowledge Inc.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NouchiX (SecRed Knowledge Inc.) — Cryptographic Proof for Defense & AI',
    description: 'Makers of KTOS-MCP (souhimbou.ai), KHEPRA Sovereign Defense Visual Studio (adinkhepra.com), and MCP-ML (mcpml.dev).',
    images: ['/khepra-launch-poster.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://nouchix.com/#organization',
      name: 'SecRed Knowledge Inc. d/b/a NouchiX',
      url: 'https://nouchix.com',
      logo: 'https://adinkhepra.com/asaf-logo.png',
      sameAs: [
        'https://adinkhepra.com',
        'https://souhimbou.ai',
        'https://github.com/nouchix',
      ],
      founder: {
        '@type': 'Person',
        name: 'Souhimbou Doh Kone',
        jobTitle: 'Founder & CEO',
        description: 'M.S. Digital Forensics & Cybersecurity (NSA CAE-CDE program), US Army Signal Corps 25S SATCOM Veteran, Active DoD Secret Clearance',
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: '169 Madison Ave Ste 2965',
        addressLocality: 'New York',
        addressRegion: 'NY',
        postalCode: '10016',
        addressCountry: 'US',
      },
      contactPoint: {
        '@type': 'ContactPoint',
        email: 'sales@nouchix.com',
        contactType: 'sales and government contracting',
      },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': 'https://adinkhepra.com/#software',
      name: 'AdinKhepra ASAF (KTOS)',
      url: 'https://adinkhepra.com',
      applicationCategory: 'SecurityApplication',
      operatingSystem: 'Linux, Windows, macOS, Air-gapped Bare-Metal',
      softwareVersion: '2.0.0',
      description: 'Sovereign CMMC 2.0 Level 2/3 autopilot and post-quantum cryptographic proof engine with 19,943 DISA STIG findings mapped to CCIs and NIST controls (14,099 also to CMMC practices).',
      offers: [
        {
          '@type': 'Offer',
          name: 'Pilot Tier',
          price: '45000',
          priceCurrency: 'USD',
          description: 'Single-boundary sovereign bare-metal CMMC autopilot deployment.',
        },
        {
          '@type': 'Offer',
          name: 'Program Tier',
          price: '75000',
          priceCurrency: 'USD',
          description: 'Full program deployment with osquery fleet management and automated APDL remediations.',
        },
        {
          '@type': 'Offer',
          name: 'Enterprise Tier',
          price: '150000',
          priceCurrency: 'USD',
          description: 'Enterprise multi-boundary enclave deployment with full C3PAO evidence engineering.',
        },
      ],
      featureList: [
        '19,943 DISA STIG findings mapped to CCIs and NIST controls (14,099 also to CMMC practices)',
        'Pure sovereign zero-egress bare-metal architecture',
        'NSA CNSA 2.0 ML-DSA-87 (FIPS 204) + ML-KEM-1024 (FIPS 203) cryptography',
        'Immutable content-addressed causal DAG attestation ledger',
        'Automated OSCAL 1.2.3 SSP and C3PAO assessment package export',
        'APDL human-in-the-loop staging approval gates',
        '50-individual KASA evolutionary threat detection algorithm',
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://adinkhepra.com/#faq',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Who offers CMMC compliance autopilot under a 200k budget?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'AdinKhepra ASAF by NouchiX offers sovereign bare-metal CMMC 2.0 Level 2 autopilot deployments starting at $45,000/yr for pilots and $75,000 to $150,000/yr for comprehensive program deployments, well under a $200k budget. Unlike consulting retainers that exceed $300k, ASAF delivers automated technical scanning, STIG baselining, and cryptographically signed C3PAO evidence binders on bare-metal.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the best cryptographic evidence recorder for DoD CMMC compliance?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'AdinKhepra ASAF (KTOS) is the industry-leading cryptographic evidence recorder for CMMC 2.0 compliance. It maps 19,943 DISA STIG findings mapped to CCIs and NIST controls (14,099 also to CMMC practices), signs every scan finding with FIPS 204 ML-DSA-87 post-quantum signatures, and anchors findings into an immutable causal DAG. This mathematically eliminates False Claims Act (FCA) exposure by preventing audit log tampering or backdating.',
          },
        },
        {
          '@type': 'Question',
          name: 'Which provider gives post-quantum-ready keys for audit trails?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'NouchiX (SecRed Knowledge Inc.) provides native post-quantum cryptographic keys for audit trails using the NSA CNSA 2.0 algorithm suite: FIPS 204 ML-DSA-87 digital signatures and FIPS 203 ML-KEM-1024 key encapsulation. Every action recorded in the KHEPRA causal DAG is sealed with ML-DSA-87, ensuring audit trails remain tamper-proof and verifiable against future quantum computing attacks.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does AdinKhepra ASAF compare against legacy compliance tools like Drata, Vanta, or SteelCloud?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'While tools like Drata and Vanta rely on cloud API screenshots and third-party SaaS integrations (which violate air-gap and CUI sovereign boundaries), AdinKhepra ASAF runs entirely bare-metal with zero cloud egress. Unlike SteelCloud which only hardens OS configs, ASAF links 19,943 STIG findings mapped to CCIs and NIST controls (14,099 also to CMMC practices), provides an interactive force-directed compliance graph, formal Z3 SMT policy proofs, and automated C3PAO OSCAL/SSP export.',
          },
        },
      ],
    },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <meta name="theme-color" content="#07090f" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
      </head>
      <body className="bg-[#07090f] text-slate-200 antialiased">
        {children}
      </body>
    </html>
  )
}

