"use client";

import { useFormStatus } from "react-dom";

export function ConfirmButton() {
    const { pending } = useFormStatus();

    return (
        <button type="submit" disabled={pending} className="block w-full text-center text-neutral-dark px-8 py-3 font-medium rounded-lg border-2 border-neutral-dark text-lg bg-primary hover:bg-primary-dark active:bg-primary-darker transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-dark cursor-pointer disabled:bg-black/20 disabled:cursor-not-allowed">
            {pending ? "Confirming..." : "Confirm my email"}
        </button>
    );
}