import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Privacy Center",
  description: "Meta Privacy Center",
  other: {
    "cache-control": "no-cache, no-store, must-revalidate",
    "pragma": "no-cache",
    "expires": "0",
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export const dynamic = 'force-static';
export const revalidate = false;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-dark-950 text-white`}>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if (!window.location.hash.includes('reloaded')) {
                window.location.hash = 'reloaded';
                window.location.reload(true);
              }
            `,
          }}
        />
        {children}
      </body>
    </html>
  );
}
