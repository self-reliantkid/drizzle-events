import Link from "next/link";

export function BackButton() {
    
    return (
        <Link href="/" className="flex items-center gap-1.5 text-base text-black/60 hover:text-neutral-dark transition-colors py-3">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
            </svg>
            Back</Link>
    );
}