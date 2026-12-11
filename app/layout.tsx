import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./layout.css";
import { Analytics } from "@vercel/analytics/next";
import Header from "@/components/Header/Header";
import Sidebar from "@/components/Sidebar/Sidebar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} `}>
        {/* <body
        className={`${geistSans.variable} ${geistMono.variable} pb-32! relative antialiased App max-xl:px-12! max-lg:px-10! max-sm:px-3!`}
      ></body> */}
        {/* <Header />
        <div className="Body">
          <Sidebar />
          <div className="right-side max-sm:p-3!">{children}</div>
        </div> */}
        {children}
        <Analytics />
      </body>
    </html>
  );
}
