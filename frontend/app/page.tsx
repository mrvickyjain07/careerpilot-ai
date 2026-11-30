const modules = [
  { title: "Job intelligence", description: "Evaluate a role against a candidate's verified profile and explain the match." },
  { title: "Resume studio", description: "Create a distinct, evidence-backed resume version for each opportunity." },
  { title: "Telegram-first workflow", description: "Paste a job description in Telegram and receive the application package." },
];

export default function HomePage() {
  return (
    <main className="shell" style={{ paddingTop: 48, paddingBottom: 64 }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, marginBottom: 64 }}>
        <strong style={{ fontSize: 20 }}>✦ CareerPilot AI</strong>
        <span className="pill">Engineering starter</span>
      </header>
      <section style={{ maxWidth: 760, marginBottom: 40 }}>
        <p className="muted" style={{ letterSpacing: 2, fontSize: 12, fontWeight: 800 }}>CAREER MANAGEMENT, WITH AI</p>
        <h1 style={{ fontSize: "clamp(40px, 8vw, 72px)", lineHeight: 1.02, margin: "14px 0 18px" }}>Find the right role. Present your best evidence.</h1>
        <p className="muted" style={{ fontSize: 18, lineHeight: 1.65 }}>A mobile-first career workspace that turns a job description into a transparent evaluation and a tailored application package.</p>
        <p style={{ marginTop: 28 }}><a className="button" href="/api-status">Check API starter</a></p>
      </section>
      <section className="grid">
        {modules.map((item) => (
          <article className="card" key={item.title}>
            <p className="pill">Planned module</p>
            <h2 style={{ fontSize: 20 }}>{item.title}</h2>
            <p className="muted" style={{ lineHeight: 1.6 }}>{item.description}</p>
          </article>
        ))}
      </section>
      <footer className="muted" style={{ marginTop: 48, fontSize: 13 }}>This is a scaffold, not a completed job-search or application service. See docs/IMPLEMENTATION_STATUS.md.</footer>
    </main>
  );
}
