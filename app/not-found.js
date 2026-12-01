import Link from "next/link";
import WireframeZero from "@/components/WireframeZero";
import NotFoundRoles from "@/components/NotFoundRoles";

export const metadata = { title: "Page not found" };

const links = [["Projects", "/projects"], ["Design", "/design"], ["About", "/about"], ["Experience", "/experience"], ["Contact", "/contact"]];

export default function NotFound() {
  return (
    <section className="wrap py-16 lg:py-24">
      <div aria-hidden="true" className="display flex items-center gap-[0.04em] text-[clamp(7rem,26vw,19rem)] leading-[0.8]">
        <span>4</span><WireframeZero /><span>4</span>
      </div>
      <p className="mt-3 text-sm text-muted">Figure 404. A page that never made it past the wireframe.</p>

      <h1 className="display mt-10 max-w-3xl text-[clamp(2.4rem,6vw,4.6rem)]">This page is still a sketch.</h1>
      <p className="mt-5 max-w-xl text-lg leading-snug">The page you're looking for doesn't exist, has moved, or the link has a typo. Nothing is broken on your side.</p>

      <div className="mt-8 max-w-xl border-l-2 border-accent pl-4"><NotFoundRoles /></div>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <Link href="/" className="rounded-full bg-ink px-6 py-3 text-[15px] font-medium text-bg transition hover:bg-accent">Back to home</Link>
        <Link href="/projects" className="rounded-full border border-line px-6 py-3 text-[15px] transition hover:border-ink">See projects</Link>
      </div>

      <nav aria-label="Pages you may have meant" className="mt-12 border-t border-line pt-6">
        <p className="text-sm text-muted">Maybe you were looking for</p>
        <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
          {links.map(([l, h]) => (<li key={h}><Link className="link-u" href={h}>{l}</Link></li>))}
        </ul>
      </nav>
    </section>
  );
}
