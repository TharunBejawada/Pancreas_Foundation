export default function Loading() {
  return (
    <div role="status" aria-label="Loading" style={{ display: "flex", flexDirection: "column", gap: 22 }}>
      <div className="skeleton" style={{ height: 110 }} />
      <div className="stats">
        {[1, 2, 3].map((n) => <div key={n} className="skeleton" style={{ height: 88 }} />)}
      </div>
      <div className="skeleton" style={{ height: 260 }} />
    </div>
  );
}
