"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white text-ink p-5">
      <div className="max-w-md w-full text-center space-y-6">
        <h1 className="text-6xl font-black tracking-tighter">Oops!</h1>
        <h2 className="text-2xl font-bold">Something went wrong</h2>
        <p className="text-neutral-500">
          We encountered an unexpected error. Please try again or return home.
        </p>
        <div className="flex flex-col gap-3">
          <button
            onClick={() => reset()}
            className="w-full rounded-full bg-ink px-7 py-3.5 font-semibold text-white hover:bg-neutral-800"
          >
            Try again
          </button>
          <a
            href="/"
            className="w-full rounded-full border px-7 py-3.5 font-semibold hover:bg-smoke"
          >
            Go back home
          </a>
        </div>
        {process.env.NODE_ENV === "development" && (
          <div className="mt-8 text-left">
            <p className="text-xs font-bold uppercase text-red-500 mb-2">Error Details:</p>
            <pre className="p-4 bg-red-50 border border-red-100 rounded-xl overflow-auto text-[10px] font-mono text-red-700">
              {error.message}
              {error.stack}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
