import type { Metadata } from "next";
import { siteUrl } from "@/lib/config";
import "./globals.css";


export const metadata: Metadata = {
	metadataBase: new URL(siteUrl),
	title: "Drizzle Events",
	description: "Events page for Drizzle Hydration",
	openGraph: {
		title: "Drizzle Generis Release",
		description: "Get early access and a 30% voucher",
		siteName: "Drizzle Events",
		type: "website",
	},
};


export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
		<html lang="en" className="h-full antialiased">
			<body className="min-h-screen flex flex-col">{children}</body>
		</html>
	);
}
