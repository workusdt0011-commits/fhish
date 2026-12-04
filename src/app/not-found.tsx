import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white text-ink p-5">
      <div className="max-w-md w-full text-center space-y-6">
        <h1 className="text-9xl font-black tracking-tighter text-volt">404</h1>
        <h2 className="text-3xl font-bold">Page not found</h2>
        <p className="text-neutral-500">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-block rounded-full bg-ink px-8 py-4 font-semibold text-white hover:bg-neutral-800 transition-all"
        >
          Return to home
        </Link>
      </div>
    </div>
  );
}
