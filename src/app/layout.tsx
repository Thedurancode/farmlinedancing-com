import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title:
    "FarmLineDancing.com | #1 Line Dancing in Central Jersey | Hillsborough NJ | Country Dancing & Barn Events",
  description:
    "Central Jersey's best line dancing destination at 656 River Rd, Hillsborough NJ 08844. Real country line dancing inside the barn every Friday, Saturday & Sunday. Beginner line dance classes, adults-only country nights, family-friendly weekend sessions. Food trucks, local wine vendors, free parking. Serving Hillsborough, Somerville, Bridgewater, Flemington, Princeton, Manville & all of Somerset County NJ.",
  keywords: [
    // Core terms
    "line dancing",
    "line dancing near me",
    "line dancing tonight",
    "line dancing this weekend",
    "country line dancing",
    "barn line dancing",
    "farm line dancing",
    "FarmLineDancing",
    "farmlinedancing.com",
    // Central Jersey
    "line dancing Central Jersey",
    "line dancing Central NJ",
    "country dancing Central Jersey",
    "barn dancing Central Jersey",
    "line dance classes Central Jersey",
    "line dance lessons Central Jersey",
    "things to do Central Jersey",
    "weekend activities Central Jersey",
    "date night Central Jersey",
    "nightlife Central Jersey",
    "country night Central Jersey",
    "fun things to do Central NJ",
    "entertainment Central Jersey",
    // Hillsborough
    "line dancing Hillsborough NJ",
    "line dancing Hillsborough",
    "line dance classes Hillsborough NJ",
    "things to do Hillsborough NJ",
    "date night Hillsborough NJ",
    "country dancing Hillsborough",
    "barn events Hillsborough NJ",
    "farm events Hillsborough NJ",
    "nightlife Hillsborough NJ",
    "656 River Rd Hillsborough NJ",
    // Somerset County
    "line dancing Somerset County",
    "line dancing Somerset County NJ",
    "dance classes Somerset County NJ",
    "country dancing Somerset County",
    "things to do Somerset County NJ",
    "entertainment Somerset County NJ",
    // Surrounding towns
    "line dancing Somerville NJ",
    "line dancing Bridgewater NJ",
    "line dancing Flemington NJ",
    "line dancing Princeton NJ",
    "line dancing Manville NJ",
    "line dancing Bound Brook NJ",
    "line dancing Raritan NJ",
    "line dancing Bernardsville NJ",
    "line dancing Branchburg NJ",
    "line dancing Belle Mead NJ",
    "line dancing Neshanic NJ",
    "line dancing Readington NJ",
    "line dancing Whitehouse Station NJ",
    "line dancing Bedminster NJ",
    "line dancing Warren NJ",
    "line dancing Watchung NJ",
    "line dancing Green Brook NJ",
    "line dancing Franklin NJ",
    "line dancing Piscataway NJ",
    "line dancing New Brunswick NJ",
    "line dancing Edison NJ",
    "line dancing Middlesex County NJ",
    "line dancing Hunterdon County NJ",
    // Class types
    "beginner line dancing NJ",
    "beginner line dance classes NJ",
    "adults only line dancing NJ",
    "adults line dancing night NJ",
    "family line dancing NJ",
    "kids line dancing NJ",
    "couples line dancing NJ",
    "group line dancing NJ",
    "line dance instruction NJ",
    "learn to line dance NJ",
    "line dance teacher NJ",
    "choreographed line dancing NJ",
    // Event types
    "country night NJ",
    "barn dance night NJ",
    "barn party NJ",
    "country music night NJ",
    "live country music NJ",
    "country bar NJ",
    "honky tonk NJ",
    "western dancing NJ",
    "two step dancing NJ",
    "boot scootin NJ",
    // New Jersey state
    "line dancing New Jersey",
    "best line dancing NJ",
    "line dancing NJ",
    "country dancing NJ",
    "barn dancing NJ",
    "dance venues NJ",
    "country dance hall NJ",
    "line dancing venues NJ",
  ],
  openGraph: {
    title:
      "FarmLineDancing.com | #1 Line Dancing in Central Jersey | Hillsborough NJ",
    description:
      "Real country line dancing at the farm in Hillsborough, NJ. Every weekend inside the barn with live instruction, food trucks, local wine & country vibes. Beginner classes, adults-only nights & family sessions. Serving all of Central Jersey & Somerset County.",
    url: "https://farmlinedancing.com",
    siteName: "FarmLineDancing.com",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "FarmLineDancing.com | Line Dancing in Central Jersey | Hillsborough NJ",
    description:
      "Central Jersey's #1 line dancing destination. Real barn, real instruction, every weekend in Hillsborough NJ. Beginner classes, adults-only nights, family sessions.",
  },
  alternates: {
    canonical: "https://farmlinedancing.com",
  },
  robots: {
    index: true,
    follow: true,
  },
  other: {
    "geo.region": "US-NJ",
    "geo.placename": "Hillsborough, New Jersey",
    "geo.position": "40.4862;-74.6282",
    ICBM: "40.4862, -74.6282",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <head>
        {/* Business Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "EntertainmentBusiness",
              name: "FarmLineDancing.com",
              alternateName: "Farm Line Dancing",
              description:
                "Central Jersey's premier line dancing destination. Real country line dancing inside the barn every weekend in Hillsborough, NJ with live instruction, beginner classes, adults-only country nights, family-friendly sessions, food trucks, and local wine vendors.",
              url: "https://farmlinedancing.com",
              telephone: "",
              address: {
                "@type": "PostalAddress",
                streetAddress: "656 River Rd",
                addressLocality: "Hillsborough",
                addressRegion: "NJ",
                postalCode: "08844",
                addressCountry: "US",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 40.4862,
                longitude: -74.6282,
              },
              areaServed: [
                { "@type": "City", name: "Hillsborough, NJ" },
                { "@type": "City", name: "Somerville, NJ" },
                { "@type": "City", name: "Bridgewater, NJ" },
                { "@type": "City", name: "Flemington, NJ" },
                { "@type": "City", name: "Princeton, NJ" },
                { "@type": "City", name: "Manville, NJ" },
                { "@type": "City", name: "Bound Brook, NJ" },
                { "@type": "City", name: "Raritan, NJ" },
                { "@type": "City", name: "Bernardsville, NJ" },
                { "@type": "City", name: "Branchburg, NJ" },
                { "@type": "City", name: "Bedminster, NJ" },
                { "@type": "City", name: "Warren, NJ" },
                { "@type": "City", name: "Watchung, NJ" },
                { "@type": "City", name: "Green Brook, NJ" },
                { "@type": "City", name: "Franklin, NJ" },
                { "@type": "City", name: "Piscataway, NJ" },
                { "@type": "City", name: "New Brunswick, NJ" },
                { "@type": "City", name: "Edison, NJ" },
                { "@type": "AdministrativeArea", name: "Somerset County, NJ" },
                { "@type": "AdministrativeArea", name: "Hunterdon County, NJ" },
                { "@type": "AdministrativeArea", name: "Middlesex County, NJ" },
                { "@type": "AdministrativeArea", name: "Central Jersey" },
              ],
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: "Friday",
                  opens: "18:00",
                  closes: "22:00",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: "Saturday",
                  opens: "14:00",
                  closes: "22:00",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: "Sunday",
                  opens: "14:00",
                  closes: "22:00",
                },
              ],
              priceRange: "$$",
              sameAs: [],
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Line Dancing Events",
                itemListElement: [
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Friday Adults-Only Line Dancing Night",
                      description:
                        "Adults-only country line dancing every Friday from 6-10 PM with guided instruction from 6-7 PM.",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Saturday & Sunday Family Line Dancing",
                      description:
                        "Family-friendly line dancing and choreographed dances every Saturday and Sunday from 2-6 PM, followed by adults-only evening sessions from 6-10 PM.",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Beginner Line Dance Classes",
                      description:
                        "Beginner-friendly guided line dance instruction every Friday, Saturday, and Sunday evening from 6-7 PM in Hillsborough NJ.",
                    },
                  },
                ],
              },
            }),
          }}
        />

        {/* Event Series Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "EventSeries",
              name: "Weekend Line Dancing at FarmLineDancing.com",
              description:
                "Weekly country line dancing events inside the barn at FarmLineDancing.com in Hillsborough, NJ. Friday adults-only nights, Saturday & Sunday family sessions and adults-only evenings. Live instruction, choreographed dances, food trucks, and local wine.",
              location: {
                "@type": "Place",
                name: "FarmLineDancing.com",
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "656 River Rd",
                  addressLocality: "Hillsborough",
                  addressRegion: "NJ",
                  postalCode: "08844",
                  addressCountry: "US",
                },
              },
              organizer: {
                "@type": "Organization",
                name: "FarmLineDancing.com",
                url: "https://farmlinedancing.com",
              },
            }),
          }}
        />

        {/* FAQ Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: [
                {
                  "@type": "Question",
                  name: "Where can I go line dancing in Central Jersey?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "FarmLineDancing.com at 656 River Rd, Hillsborough NJ 08844 is Central Jersey's premier line dancing destination. We offer real country line dancing inside the barn every Friday, Saturday, and Sunday with live instruction, food trucks, and local wine vendors.",
                  },
                },
                {
                  "@type": "Question",
                  name: "What are the line dancing hours at FarmLineDancing?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Friday: 6 PM–10 PM (adults only, with line dance lesson from 6–7 PM). Saturday & Sunday: 2 PM–6 PM (open to everyone, line dancing & choreographed dances), 6–7 PM (adults-only line dance class), 7–10 PM (adults-only dancing).",
                  },
                },
                {
                  "@type": "Question",
                  name: "Do I need experience to go line dancing at FarmLineDancing.com?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "No! FarmLineDancing.com is beginner-friendly. Every session starts with guided instruction from a line dance teacher. Whether you've never line danced before or you're experienced, you'll have a great time.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Is FarmLineDancing family friendly?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes! Saturday and Sunday from 2 PM to 6 PM are open to all ages with line dancing and choreographed dances for the whole family. Friday evenings and Saturday/Sunday after 6 PM are adults only.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Where is FarmLineDancing located?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "FarmLineDancing.com is located at 656 River Rd, Hillsborough, NJ 08844 in Somerset County, Central Jersey. We have free on-site parking. We serve dancers from Hillsborough, Somerville, Bridgewater, Flemington, Princeton, Manville, Bound Brook, Raritan, Bernardsville, Branchburg, and all of Central New Jersey.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Is there food and drinks at FarmLineDancing?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes! We have local food trucks on site every weekend plus local wine vendors so you can enjoy great food and drinks while you dance.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Is there parking at FarmLineDancing?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes, FarmLineDancing.com has plenty of free on-site parking right at the farm. Pull up and head straight to the barn.",
                  },
                },
                {
                  "@type": "Question",
                  name: "What kind of dancing is at FarmLineDancing?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "FarmLineDancing.com features real country line dancing with scheduled instruction, choreographed group dances, and open dancing. Our line dance teacher guides every session so beginners and experienced dancers all have fun.",
                  },
                },
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
