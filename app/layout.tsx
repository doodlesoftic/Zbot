import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-inter",
  display: "swap",
});

// Once licensed Neue Montreal .woff2 files are placed in /public/fonts,
// uncomment localFont below and add its variable to <html>:
// import localFont from "next/font/local";
// const neueMontreal = localFont({
//   src: [
//     { path: "../public/fonts/NeueMontreal-Light.woff2", weight: "300" },
//     { path: "../public/fonts/NeueMontreal-Regular.woff2", weight: "400" },
//     { path: "../public/fonts/NeueMontreal-Medium.woff2", weight: "500" },
//     { path: "../public/fonts/NeueMontreal-Bold.woff2", weight: "700" },
//   ],
//   variable: "--font-neue-montreal",
//   display: "swap",
// });

export const metadata: Metadata = {
  title: {
    default: "Zbot | WhatsApp Marketing Platform for Serious Businesses",
    template: "%s",
  },
  description:
    "Run campaigns, sales and support on the WhatsApp Business Platform from one workspace.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-paper text-midnight">
        {children}
      </body>
    </html>
  );
}
