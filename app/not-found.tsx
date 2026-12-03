import Link from "next/link";

export default function NotFound() {
  return (
    <div className="shell flex min-h-[60vh] flex-col justify-center py-20">
      <p className="label text-accent">404</p>
      <h1 className="mt-4 max-w-xl font-display text-[clamp(2rem,5vw,3.2rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink">
        This route didn&apos;t ship.
      </h1>
      <p className="mt-4 max-w-md text-[0.9375rem] leading-relaxed text-muted">
        The page you were looking for doesn&apos;t exist, or it moved. The work index is
        probably where you want to be.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/work" className="btn btn-primary h-10">
          View the work
        </Link>
        <Link href="/" className="btn btn-ghost h-10">
          Back home
        </Link>
      </div>
    </div>
  );
}