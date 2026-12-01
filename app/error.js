"use client";
import Link from "next/link";
import { useEffect } from "react";

export default function Error({ error, reset }) {
  useEffect(() => { console.error(error); }, [error]);
  return (
    <section className="wrap py-20">
      <p className="text-sm text-muted">Something broke on my side</p>
      <h1 className="display mt-3 max-w-3xl text-[clamp(2.6rem,7vw,5.5rem)]">This page tripped over its own code.</h1>
      <p className="mt-6 max-w-xl text-lg leading-snug">It's not you. Try again, and if it keeps happening, go back home or tell me about it.</p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <button onClick={() => reset()} className="rounded-full bg-ink px-6 py-3 text-[15px] font-medium text-bg transition hover:bg-accent">Try again</button>
        <Link href="/" className="rounded-full border border-line px-6 py-3 text-[15px] transition hover:border-ink">Back to home</Link>
        <Link href="/contact" className="link-u px-2 py-3 text-[15px]">Report it</Link>
      </div>
    </section>
  );
}
