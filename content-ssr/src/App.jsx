export default function App({ title, subtitle, highlights = [], summary }) {
  return (
    <article style={styles.container}>
      <header>
        <p style={styles.subtitle}>{subtitle}</p>
        <h1 style={styles.title}>{title}</h1>
      </header>
      <section style={styles.highlights}>
        {highlights.map((item) => (
          <div key={item.label} style={styles.highlightCard}>
            <span style={styles.highlightValue}>{item.value}</span>
            <span style={styles.highlightLabel}>{item.label}</span>
          </div>
        ))}
      </section>
      <section style={styles.summary}>
        <h2 style={styles.summaryHeading}>Summary</h2>
        <p style={styles.summaryText}>{summary}</p>
      </section>
    </article>
  );
}

const styles = {
  container: {
    background: 'linear-gradient(145deg, rgba(37, 99, 235, 0.14), rgba(79, 70, 229, 0.22))',
    borderRadius: '18px',
    padding: '2rem',
    boxShadow: '0 20px 50px rgba(15, 23, 42, 0.25)',
    color: '#0f172a',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem'
  },
  subtitle: {
    margin: 0,
    textTransform: 'uppercase',
    letterSpacing: '0.18em',
    fontSize: '0.75rem',
    color: '#475569'
  },
  title: {
    margin: '0.35rem 0 0',
    fontSize: '2rem',
    color: '#0b1120'
  },
  highlights: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
    gap: '1rem'
  },
  highlightCard: {
    background: 'rgba(255, 255, 255, 0.82)',
    borderRadius: '14px',
    padding: '1rem 1.25rem',
    boxShadow: 'inset 0 0 0 1px rgba(148, 163, 184, 0.25)',
    display: 'flex',
    flexDirection: 'column'
  },
  highlightValue: {
    fontSize: '1.75rem',
    fontWeight: 600,
    color: '#1d4ed8'
  },
  highlightLabel: {
    fontSize: '0.85rem',
    color: '#475569'
  },
  summary: {
    background: 'rgba(15, 23, 42, 0.82)',
    color: '#e2e8f0',
    borderRadius: '14px',
    padding: '1.5rem',
    lineHeight: 1.6
  },
  summaryHeading: {
    margin: '0 0 0.75rem 0',
    fontSize: '1.1rem'
  },
  summaryText: {
    margin: 0,
    fontSize: '0.95rem'
  }
};
