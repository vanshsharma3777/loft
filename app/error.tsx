"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <>
      <h1>Something went wrong.</h1>
      <button onClick={reset}>Try again</button>
    </>
  );
}
