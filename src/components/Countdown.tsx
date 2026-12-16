"use client";

import { useEffect, useState } from "react";

export function Countdown({ startsAt }: { startsAt: number }) {
    const [now, setNow] = useState<number | null>(null);
    useEffect(() => {
        const updateNow = () => setNow(Date.now());
        const timeoutId = setTimeout(updateNow, 0);
        const intervalId = setInterval(() => { setNow(Date.now()) }, 1000);

        return () => {
            clearTimeout(timeoutId);
            clearInterval(intervalId);
        };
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
        <>
            <div className="flex items-end justify-center gap-2">
                <div className="text-[clamp(6rem,min(43vw,24dvh),21rem)] font-pixel leading-none tabular-nums">{String(days)}</div>
                <span className="text-4xl font-bold leading-none w-min">{days === 1 ? "Day" : "Days"} to go</span>
            </div>

            <div className="grid grid-cols-3 gap-3 w-full">
                <div className="flex flex-col items-center border-2 border-neutral-dark bg-primary p-2">
                    <div className="text-5xl tabular-nums font-semibold">{String(hours).padStart(2, "0")}</div>
                    <span className="text-2xl tracking-wide">{hours === 1 ? "Hour" : "Hours"}</span>
                </div>
                <div className="flex flex-col items-center border-2 border-neutral-dark bg-primary p-2">
                    <div className="text-5xl tabular-nums font-semibold">{String(minutes).padStart(2, "0")}</div>
                    <span className="text-2xl tracking-wide">{minutes === 1 ? "Min" : "Mins"}</span>
                </div>
                <div className="flex flex-col items-center border-2 border-neutral-dark bg-semantic p-2">
                    <div className="text-5xl tabular-nums font-semibold">{String(actualSeconds).padStart(2, "0")}</div>
                    <span className="text-2xl tracking-wide">{seconds === 1 ? "Sec" : "Secs"}</span>
                </div>
            </div>
        </>
    );
}