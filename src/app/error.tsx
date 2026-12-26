"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="wrap flex min-h-[80svh] flex-col items-center justify-center pt-24 text-center">
      <p className="eyebrow mb-4">Something went wrong</p>
      <h1 className="display h-lg">We couldn’t load this page.</h1>
      <button type="button" onClick={reset} className="btn btn-solid mt-8">
        Try again
      </button>
    </div>
  );
}
