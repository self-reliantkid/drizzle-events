import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
	title: "Drizzle Events",
	description: "Events page for Drizzle Hydration",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
		<html lang="en" className="h-full antialiased">
			<body className="min-h-screen flex flex-col">{children}</body>
		</html>
	);
}
