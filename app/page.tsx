const years = ["FY 2023–24", "FY 2024–25", "FY 2025–26"];

export default function Home() {
  return (
    <main>
      <header className="masthead">
        <div className="wordmark"><span aria-hidden="true">P→P</span> Promise Tracker</div>
        <div className="status"><span aria-hidden="true" /> Build in progress</div>
      </header>

      <section className="hero" aria-labelledby="page-title">
        <p className="eyebrow">Reliance Industries · annual report review</p>
        <h1 id="page-title">What was promised.<br />What happened next.</h1>
        <p className="summary">
          A source-linked ledger that follows management promises across complete annual reports.
        </p>
      </section>

      <section className="report-strip" aria-label="Reports in scope">
        <p>Reports in scope</p>
        <ol>{years.map((year, index) => <li key={year}><span>0{index + 1}</span>{year}</li>)}</ol>
      </section>

      <footer>
        <span>Foundation deployed</span>
        <span>Core analysis flow is the next milestone</span>
      </footer>
    </main>
  );
}
