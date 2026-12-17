import type { Metadata } from "next";
import { siteUrl } from "@/lib/config";
import "./globals.css";


export const metadata: Metadata = {
	metadataBase: new URL(siteUrl),
	title: {
		default: "Drizzle Events",
		template: "%s | Drizzle Events",
	},
	description: "Drizzle Hydration launches, popups, events and releases",
	openGraph: {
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
