export default function ApiStatusPage() {
  const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";
  return (
    <main className="shell" style={{ paddingTop: 48 }}>
      <a className="muted" href="/">← Home</a>
      <h1>API starter</h1>
      <p className="muted">The backend base URL is configured as:</p>
      <pre className="card" style={{ overflowX: "auto" }}>{apiBase}</pre>
      <p className="muted">Open <a href={`${apiBase.replace(/\/api\/v1$/, "")}/health/live`} target="_blank" rel="noreferrer">the API liveness endpoint</a> to verify the local backend container.</p>
    </main>
  );
}
