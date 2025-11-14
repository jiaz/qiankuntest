export default function App({ items = [], activeItem }) {
  return (
    <nav style={styles.container} aria-label="Primary navigation">
      <h2 style={styles.heading}>Navigation</h2>
      <ul style={styles.list}>
        {items.map((item) => (
          <li
            key={item.href}
            style={{
              ...styles.listItem,
              ...(activeItem === item.label ? styles.activeItem : null)
            }}
          >
            <a href={item.href} style={styles.link}>
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    background: 'linear-gradient(180deg, #1e293b, #0f172a)',
    color: '#e2e8f0',
    borderRadius: '14px',
    padding: '1.5rem',
    boxShadow: '0 15px 35px rgba(15, 23, 42, 0.4)'
  },
  heading: {
    margin: '0 0 1rem 0',
    fontSize: '1.25rem',
    fontWeight: 600,
    letterSpacing: '0.03em'
  },
  list: {
    listStyle: 'none',
    margin: 0,
    padding: 0,
    display: 'grid',
    gap: '0.75rem'
  },
  listItem: {
    borderRadius: '10px',
    transition: 'background 0.2s ease, transform 0.2s ease'
  },
  activeItem: {
    background: 'rgba(59, 130, 246, 0.2)',
    transform: 'translateX(4px)'
  },
  link: {
    display: 'block',
    color: 'inherit',
    textDecoration: 'none',
    padding: '0.75rem 1rem',
    fontWeight: 500
  }
};
