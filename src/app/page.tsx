import { Countdown } from "@/components/Countdown";
import { currentEventSlug, discountPct } from "@/lib/config";
import { getEvent } from "@/lib/events";
import Link from "next/link";
import { notFound } from "next/navigation";
import { dateFormat } from "@/lib/format";
import { Metadata } from "next";


export async function generateMetadata(): Promise<Metadata> {
	const event = await getEvent(currentEventSlug);

	if (event === null) {
		return {};
	}

	const eventTitle = event.name;
	const eventDescription = `Drizzle Shop opens at ${dateFormat(event.startsAt)}. Sign up to get a ${discountPct}% voucher now.`;

	return {
		title: eventTitle,
		description: eventDescription,
		openGraph: {
			title: eventTitle,
			description: eventDescription,
			siteName: "Drizzle Events",
			type: "website",
		}
	}
}


export default async function Home() {
	const event = await getEvent(currentEventSlug);

	if (event === null) {
		notFound();
	}

	return (
		<main className="flex flex-col items-center min-h-dvh px-6 py-4 justify-evenly gap-5">
			<div className="w-full max-w-xl text-center">
				<h1 className="text-3xl font-bold">{event.name}</h1>
				<p className="text-neutral-dark/80 mt-2">Drizzle Shop opens</p>
				<p className="text-neutral-dark/80">{dateFormat(event.startsAt)}</p>
			</div>

			<div role="timer" className="flex flex-col gap-10 w-full max-w-xl">
				<Countdown startsAt={event.startsAt} />
			</div>

			<section className="w-full max-w-xl border-2 border-neutral-dark overflow-hidden rounded-lg">
				<div className="grid grid-cols-[1fr_auto]">
					<div className="p-3">
						<h2 className="text-[22px] font-semibold">Early Access</h2>
						<p className="text-sm mt-1 text-neutral-dark/80">Tap <strong>Notify me</strong> to claim your voucher. Valid at checkout till 11:59 PM GMT.</p>
					</div>
					<div className="flex flex-col items-center justify-center bg-semantic border-l-2 border-neutral-dark px-5">
						<span className="text-[40px] leading-none tabular-nums font-semibold">{discountPct}%</span>
						<span className="text-xl leading-none uppercase tracking-wide font-semibold">off</span>
					</div>
				</div>
			</section>

			<div className="w-full max-w-xl">
				<Link href="/notify" className="block w-full text-center text-neutral-dark px-8 py-3 font-medium rounded-lg border-2 border-neutral-dark text-lg bg-primary hover:bg-primary-dark active:bg-primary-darker transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-dark">Notify me</Link>
			</div>
		</main>
	);
}