export function dateFormat(startTime: number) {
    const date = new Date(startTime * 1000);
	const formatter = new Intl.DateTimeFormat("en-US", {
		year: "numeric",
		month: "short",
		day: "numeric",
		hour: "numeric",
		minute: "2-digit",
		timeZone: "Africa/Accra",
		timeZoneName: "short",
	});

    return formatter.format(date);
}