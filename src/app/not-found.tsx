import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#05050a] px-4 text-center">
      <p className="text-xs tracking-[0.3em] text-fuchsia-300/80 uppercase">404</p>
      <h1 className="mt-2 text-2xl font-semibold text-white sm:text-4xl">
        Sector Not Found
      </h1>
      <p className="mt-3 max-w-md text-sm text-white/60 sm:text-base">
        The requested coordinates do not exist in the Dees&apos;s Saloon Beauty Galaxy.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-full border border-white/20 px-5 py-2 text-xs tracking-widest text-white uppercase transition-colors hover:bg-white/10"
      >
        Return to Entrance
      </Link>
    </div>
  );
}
