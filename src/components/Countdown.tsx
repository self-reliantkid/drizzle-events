"use client";

import { useEffect, useState } from "react";

export function Countdown({ startsAt }: { startsAt: number }) {
    const [now, setNow] = useState<number | null>(null);
    useEffect(() => {
        setNow(Date.now());
        const intervalId = setInterval(() => { setNow(Date.now()) }, 1000);

        return () => clearInterval(intervalId);
    }, []);

    if (now === null) {
        return <time>-------</time>;
    }

    const millisecs = Math.max(0, (startsAt * 1000) - now);

    if (millisecs === 0) {
        return <span>We are live now</span>;
    }

    const seconds = Math.floor(millisecs / 1000);
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const actualSeconds = Math.floor((seconds % 60));

    return (
        <section>
            {String(days).padStart(2, "0")}days : {String(hours).padStart(2, "0")}hours : {String(minutes).padStart(2, "0")}minutes : {String(actualSeconds).padStart(2, "0")}seconds
        </section>
    );
}