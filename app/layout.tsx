import type { Metadata } from "next";
import { Inter } from "next/font/google";
import SocialSidebar from "@/components/SocialSidebar";
import "./globals.css";
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
    title: "Sai Teja Epuri - DevOps Engineer",
    description: "DevOps Portfolio of Sai Teja Epuri",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="dark scroll-smooth">
            <body className={`${inter.variable} font-sans antialiased bg-[#121212] text-white`}>
                {children}
                <SocialSidebar />
            </body>
        </html>
    );
}
