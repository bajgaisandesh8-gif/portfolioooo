import Link from "next/link";
export default function NotFound() {
 return <main className="grid min-h-[75vh] place-items-center px-6 text-center"><div><p className="font-mono text-sm text-accent-ink">ERROR 404</p><h1 className="mt-4 font-display text-5xl font-semibold text-ink">Page not found.</h1><p className="mt-4 text-mist">The page may have moved or the address may be incorrect.</p><Link href="/" className="mt-8 inline-flex min-h-11 items-center rounded-lg bg-accent px-5 font-semibold text-black">Return home</Link></div></main>;
}