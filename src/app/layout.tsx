import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Public_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Ebook Haven - Discover Your Next Favorite Story',
  description: 'Explore a vast digital library of ebooks across all genres. Personalized recommendations, cross-device syncing, and flexible reading plans await.',
  keywords: ["ebooks, digital books, online library, read books, book subscription, bestsellers, indie books, reading app"],
  openGraph: {
    "title": "Ebook Haven - Discover Your Next Favorite Story",
    "description": "Explore a vast digital library of ebooks across all genres. Personalized recommendations, cross-device syncing, and flexible reading plans await.",
    "url": "https://ebookhaven.com",
    "siteName": "Ebook Haven",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/unrecognizable-woman-with-laptop-reading-book_23-2147779314.jpg",
        "alt": "Person reading an ebook"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Ebook Haven - Discover Your Next Favorite Story",
    "description": "Explore a vast digital library of ebooks across all genres. Personalized recommendations, cross-device syncing, and flexible reading plans await.",
    "images": [
      "http://img.b2bpic.net/free-photo/unrecognizable-woman-with-laptop-reading-book_23-2147779314.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${publicSans.variable} ${inter.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
