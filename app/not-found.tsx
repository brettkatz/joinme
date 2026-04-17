import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4 px-6 text-center">
      <div className="text-5xl">🤷</div>
      <h1 className="text-[24px] font-bold text-ink">Nothing here</h1>
      <p className="text-muted text-sm">That page doesn&apos;t exist.</p>
      <Link
        href="/feed"
        className="mt-2 bg-coral text-white rounded-pill h-11 px-6 font-bold inline-flex items-center"
      >
        Back to feed
      </Link>
    </main>
  );
}
