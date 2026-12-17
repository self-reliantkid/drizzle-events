"use client";

import { useEffect, useState } from "react";


interface CountdownViewProps {
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
}

function CountdownView({ days, hours, minutes, seconds }: CountdownViewProps) {
    return (
        <>
            <div className="flex items-end justify-center gap-2">
                <div className="text-[clamp(6rem,min(43vw,24dvh),21rem)] font-pixel leading-none tabular-nums">{days}</div>
                <span className="text-4xl font-bold leading-none w-min">{days === "1" ? "Day" : "Days"} to go</span>
            </div>

            <div className="grid grid-cols-3 gap-3 w-full">
                <div className="flex flex-col items-center border-2 border-neutral-dark bg-primary p-2 rounded-lg">
                    <div className="text-5xl tabular-nums font-semibold">{hours}</div>
                    <span className="text-2xl tracking-wide">{hours === "01" ? "Hour" : "Hours"}</span>
                </div>
                <div className="flex flex-col items-center border-2 border-neutral-dark bg-primary p-2 rounded-lg">
                    <div className="text-5xl tabular-nums font-semibold">{minutes}</div>
                    <span className="text-2xl tracking-wide">{minutes === "01" ? "Min" : "Mins"}</span>
                </div>
                <div className="flex flex-col items-center border-2 border-neutral-dark bg-semantic p-2 rounded-lg">
                    <div className="text-5xl tabular-nums font-semibold">{seconds}</div>
                    <span className="text-2xl tracking-wide">{seconds === "01" ? "Sec" : "Secs"}</span>
                </div>
            </div>
        </>
    );
}



export function Countdown({ startsAt }: { startsAt: number }) {
    const [now, setNow] = useState<number | null>(null);
    useEffect(() => {
        const updateNow = () => setNow(Date.now());
        const timeoutId = setTimeout(updateNow, 0);
        const intervalId = setInterval(updateNow, 1000);

        return () => {
            clearTimeout(timeoutId);
            clearInterval(intervalId);
        };
    }, []);

    if (now === null) {
        return <CountdownView days="--" hours="--" minutes="--" seconds="--" />;
    }

    const millisecs = Math.max(0, (startsAt * 1000) - now);

    if (millisecs === 0) {
        return (
            <div className="flex items-center justify-center py-16 text-center">
                <span className="text-6xl sm:text-8xl font-bold tracking-tight text-neutral-dark">
                    We are live now
                </span>
            </div>
        );
    }

    const totalSeconds = Math.floor(millisecs / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = Math.floor((totalSeconds % 60));

    return (
        <CountdownView days={String(days)} hours={String(hours).padStart(2, "0")} minutes={String(minutes).padStart(2, "0")} seconds={String(seconds).padStart(2, "0")} />
    );
}