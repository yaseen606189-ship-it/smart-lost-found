export function PageLoader() {
  return (
    <div className="content" aria-busy="true" aria-label="Loading page">
      <div className="skeleton sk-title" />
      <div className="skeleton sk-line" />
      <div className="cards" style={{ marginTop: 28 }}>
        {[0, 1, 2].map((i) => (
          <div className="skeleton sk-card" key={i} />
        ))}
      </div>
    </div>
  );
}
