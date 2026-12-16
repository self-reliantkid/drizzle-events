export function dateFormat(startTime: number) {
    const date = new Date(startTime * 1000);
	const formatter = new Intl.DateTimeFormat("en-US", {
		dateStyle: "medium",
		timeStyle: "short",
		timeZone: "Africa/Accra",
	});

    return formatter.format(date);
}