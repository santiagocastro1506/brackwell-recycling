import Link from "next/link";

export default function NotFound() {
  return (
    <section className="pt-16 md:pt-28">
      <div className="wrap">
        <p className="tag text-muted">Error 404</p>
        <h1 className="display mt-4 max-w-3xl text-5xl md:text-7xl">This page went out with the last load</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
          The address may be mistyped, or the page has moved. The home page has everything we do.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-primary">
            Go to the home page
          </Link>
          <Link href="/accepted" className="btn btn-outline">
            Check what we accept
          </Link>
        </div>
      </div>
    </section>
  );
}
