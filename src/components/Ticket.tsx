import { ReactNode } from "react";

function Divider() {
    return (
        <div className="relative">
            <div className="absolute size-6 rounded-full bg-neutral-light -left-3 -top-3"></div>
            <div className="border-t-2 border-dashed border-neutral-dark/30 mx-5"></div>
            <div className="absolute size-6 rounded-full bg-neutral-light -right-3 -top-3"></div>
        </div>
    );
}


interface TicketProps {
    top: ReactNode;
    bottom: ReactNode;
    stub?: ReactNode;
}

export function Ticket({ top, bottom, stub }: TicketProps) {
    return (
        <div className="relative w-full max-w-xl bg-white rounded-2xl shadow-md ring-1 ring-black/10">
            <div className="p-6">{top}</div>
            <Divider />
            <div className="p-6">{bottom}</div>
            {stub && (
                <>
                    <Divider />
                    <div className="p-6 bg-primary/10 rounded-b-2xl flex flex-col items-center gap-3">
                        {stub}
                    </div>
                </>
            )}
        </div>
    );
}