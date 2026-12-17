"use client";

import { useRouter } from "next/navigation";


interface BackButtonProps {
    fallbackHref?: string;
    label?: string;
}

export function BackButton({ fallbackHref = "/", label = "Back" }: BackButtonProps) {
    const router = useRouter();

    const handleBack = () => {
        if (window.history.length > 1) {
            router.back();
        }
        else {
            router.push(fallbackHref);
        }
    }

    return (
        <button type="button" onClick={handleBack} className="inline-flex items-center gap-1.5 text-base text-black/60 hover:text-neutral-dark transition-all cursor-pointer py-2 active:scale-95 group -ml-2 px-2 select-none rounded-md hover:bg-black/5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform duration-150 group-hover:-translate-x-0.5 group-active:-translate-x-1">
                <polyline points="15 18 9 12 15 6" />
            </svg>
            {label}
        </button>
    );
}