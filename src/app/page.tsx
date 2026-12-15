import { Countdown } from "@/components/Countdown";
import { SignupForm } from "@/components/SignupForm";
import { currentEventSlug } from "@/lib/config";
import { getEvent } from "@/lib/events";
import { notFound } from "next/navigation";

export default async function Home() {

	const event = await getEvent(currentEventSlug);

	if (event === null) {
		notFound();
	}

	return (
		<section>
			<h1>{event.name}</h1>
			<p>{new Date(event.startsAt * 1000).toISOString()}</p>
			<Countdown startsAt={event.startsAt} />
			<SignupForm />
		</section>
	);
}