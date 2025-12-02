import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Chef on Demand - Znajdź Idealnego Szefa Kuchni",
    description: "Zamów profesjonalnego kucharza do swojego domu. Wyjątkowe doznania kulinarne na wyciągnięcie ręki.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return children;
}
