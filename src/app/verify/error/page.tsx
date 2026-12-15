import Link from "next/link";

export default function ErrorPage() {
    return (
        <section>
            <h1>Something went wrong</h1>
            <p>Wait a moment, then click the link in your email again</p>

            <Link href="/">Back to home</Link>
        </section>
    );
}