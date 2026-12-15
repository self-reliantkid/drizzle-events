import Link from "next/link";

export default function InvalidPage() {
    return (
        <section>
            <h1>This link is invalid</h1>
            <Link href="/">Back to home</Link>
        </section>
    );
}