"use client";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <div className="card empty">
      <h2>This screen could not load</h2>
      <p>Please try again in a moment.</p>
      <button type="button" className="button solid" onClick={reset}>Try again</button>
    </div>
  );
}
