import { ReactNode } from "react";

export function Ticket({ top, bottom }: { top: ReactNode, bottom: ReactNode }) {
    return (
        <div className="relative w-full max-w-xl bg-white rounded-2xl shadow-md ring-1 ring-black/10">
            <div className="p-6">{top}</div>
            <div className="relative">
                <div className="absolute size-6 rounded-full bg-neutral-light -left-3 -top-3"></div>
                <div className="border-t-2 border-dashed border-neutral-dark/30 mx-5"></div>
                <div className="absolute size-6 rounded-full bg-neutral-light -right-3 -top-3"></div>
            </div>
            <div className="p-6">{bottom}</div>
        </div>
    );
}