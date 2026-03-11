import React from 'react';

// ── Icon definitions (inline SVG paths) ──────────────────────────────────
const ICONS = {
  // Strategy
  vision:      'M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16zm-1-11h2v6h-2zm0-4h2v2h-2z',
  compass:     'M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71zM12 5.35L16.08 18H12V5.35zM12 18H7.92L12 5.35V18z',
  lightbulb:   'M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z',
  people:      'M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z',
  scale:       'M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20c4 0 4-2 8-2s4 2 8 2v-2c-4 0-4-2-8-2-1.13 0-1.9.16-2.53.33C14.28 12.21 16.4 9.4 17 8zm-5 8.5a2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 0 0 5z',
  star:        'M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z',
  // Programs
  building:    'M17 11V3H7v4H3v14h8v-4h2v4h8V11h-4zM7 19H5v-2h2v2zm0-4H5v-2h2v2zm0-4H5v-2h2v2zm4 4H9v-2h2v2zm0-4H9v-2h2v2zm0-4H9V7h2v2zm4 8h-2v-2h2v2zm0-4h-2v-2h2v2zm0-4h-2V7h2v2zm4 8h-2v-2h2v2zm0-4h-2v-2h2v2z',
  wrench:      'M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z',
  chart:       'M3.5 18.49l6-6.01 4 4L22 6.92l-1.41-1.41-7.09 7.97-4-4L2 16.99z',
  tool:        'M12.9 6.858l4.242 4.243L7.242 21H3v-4.243l9.9-9.9zm1.414-1.414l2.121-2.122a1 1 0 0 1 1.414 0l2.829 2.829a1 1 0 0 1 0 1.414l-2.122 2.121-4.242-4.242z',
  lightning:   'M7 2v11h3v9l7-12h-4l4-8z',
  refresh:     'M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z',
  // Governance
  shield:      'M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z',
  calendar:    'M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z',
  checkmark:   'M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z',
  lock:        'M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z',
  // Technology
  database:    'M12 3C7.58 3 4 4.79 4 7v10c0 2.21 3.58 4 8 4s8-1.79 8-4V7c0-2.21-3.58-4-8-4zm0 2c3.87 0 6 1.5 6 2s-2.13 2-6 2-6-1.5-6-2 2.13-2 6-2zm0 14c-3.87 0-6-1.5-6-2v-2.23c1.61.78 3.72 1.23 6 1.23s4.39-.45 6-1.23V17c0 .5-2.13 2-6 2z',
  connect:     'M17 7h-4v2h4c1.65 0 3 1.35 3 3s-1.35 3-3 3h-4v2h4c2.76 0 5-2.24 5-5s-2.24-5-5-5zm-6 8H7c-1.65 0-3-1.35-3-3s1.35-3 3-3h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-2zm-3-4h8v2H8z',
  settings:    'M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.57 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z',
  // Operations
  hammer:      'M13.783 4.641L7.85 10.574l1.59 1.59-2.121 2.12-1.591-1.589-4.243 4.243 4.95 4.95 8.485-8.485-1.137-8.762zm3.89 1.503l-2.121 2.12 1.59 1.59-1.417 1.416-1.591-1.59-1.414 1.415 4.95 4.95 4.243-4.244-4.24-5.657z',
  map:         'M20.5 3l-.16.03L15 5.1 9 3 3.36 4.9c-.21.07-.36.25-.36.48V20.5c0 .28.22.5.5.5l.16-.03L9 18.9l6 2.1 5.64-1.9c.21-.07.36-.25.36-.48V3.5c0-.28-.22-.5-.5-.5zM15 19l-6-2.11V5l6 2.11V19z',
  alert:       'M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z',
  // General
  arrow_right: 'M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z',
  info:        'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z',
  download:    'M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z',
  book:        'M18 2h-8L4 8v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zM6 8l4-4h8v16H6V8z',
};

// ── Base SVG icon ─────────────────────────────────────────────────────────
export function Icon({ name, size = 20, color = 'currentColor', style = {} }) {
  const path = ICONS[name];
  if (!path) return null;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      style={{ flexShrink: 0, ...style }}
    >
      <path d={path} />
    </svg>
  );
}

// ── Icon Card — used in grids ─────────────────────────────────────────────
export function IconCard({ icon, title, children, color = '#058B84', href }) {
  const inner = (
    <div style={{
      border: '1px solid #E5E7EB',
      borderRadius: '10px',
      padding: '1.25rem',
      background: '#fff',
      height: '100%',
      transition: 'box-shadow 0.15s, border-color 0.15s',
      cursor: href ? 'pointer' : 'default',
    }}
    onMouseEnter={e => {
      e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.10)';
      e.currentTarget.style.borderColor = color;
    }}
    onMouseLeave={e => {
      e.currentTarget.style.boxShadow = 'none';
      e.currentTarget.style.borderColor = '#E5E7EB';
    }}
    >
      <div style={{
        width: 44, height: 44, borderRadius: 10,
        background: color + '18',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: '0.75rem',
      }}>
        <Icon name={icon} size={22} color={color} />
      </div>
      <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.4rem', color: '#111827' }}>
        {title}
      </div>
      <div style={{ fontSize: '0.85rem', color: '#4B5563', lineHeight: 1.55 }}>
        {children}
      </div>
      {href && (
        <div style={{ marginTop: '0.75rem', fontSize: '0.8rem', color, fontWeight: 600 }}>
          Learn more →
        </div>
      )}
    </div>
  );

  if (href) {
    return <a href={href} style={{ textDecoration: 'none', display: 'block', height: '100%' }}>{inner}</a>;
  }
  return inner;
}

// ── Card Grid wrapper ─────────────────────────────────────────────────────
export function CardGrid({ cols = 3, children }) {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: `repeat(auto-fit, minmax(${cols === 2 ? '280px' : '220px'}, 1fr))`,
      gap: '1rem',
      margin: '1.5rem 0',
    }}>
      {children}
    </div>
  );
}

// ── Step — numbered process step ─────────────────────────────────────────
export function Step({ number, title, color = '#058B84', children }) {
  return (
    <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.25rem', alignItems: 'flex-start' }}>
      <div style={{
        width: 36, height: 36, borderRadius: '50%',
        background: color, color: '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontWeight: 800, fontSize: '0.9rem', flexShrink: 0, marginTop: 2,
      }}>
        {number}
      </div>
      <div>
        <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.2rem', color: '#111827' }}>
          {title}
        </div>
        <div style={{ fontSize: '0.875rem', color: '#4B5563', lineHeight: 1.6 }}>
          {children}
        </div>
      </div>
    </div>
  );
}

// ── StatusBadge ───────────────────────────────────────────────────────────
const STATUS_STYLES = {
  active:   { bg: '#D1FAE5', color: '#065F46' },
  planned:  { bg: '#DBEAFE', color: '#1E40AF' },
  dev:      { bg: '#FEF3C7', color: '#92400E' },
  gap:      { bg: '#FEE2E2', color: '#991B1B' },
};

export function StatusBadge({ type = 'active', children }) {
  const s = STATUS_STYLES[type] || STATUS_STYLES.active;
  return (
    <span style={{
      display: 'inline-block',
      padding: '0.15rem 0.65rem',
      borderRadius: 12,
      fontSize: '0.75rem',
      fontWeight: 600,
      background: s.bg,
      color: s.color,
    }}>
      {children}
    </span>
  );
}

// ── LayerBadge ────────────────────────────────────────────────────────────
const LAYER_COLORS = {
  l1: { bg: '#1A3A5C', color: '#fff' },
  l2: { bg: '#058B84', color: '#fff' },
  l3: { bg: '#1C3528', color: '#fff' },
  gap: { bg: '#FEE2E2', color: '#B91C1C', border: '1px solid #FECACA' },
};

export function LayerBadge({ layer, children }) {
  const s = LAYER_COLORS[layer] || LAYER_COLORS.l2;
  return (
    <span style={{
      display: 'inline-block',
      padding: '0.2rem 0.75rem',
      borderRadius: 4,
      fontSize: '0.75rem',
      fontWeight: 700,
      letterSpacing: '0.05em',
      textTransform: 'uppercase',
      marginBottom: '0.75rem',
      border: s.border || 'none',
      background: s.bg,
      color: s.color,
    }}>
      {children}
    </span>
  );
}

// ── Hero banner ───────────────────────────────────────────────────────────
export function Hero({ title, subtitle, actions = [] }) {
  return (
    <div style={{
      background: 'linear-gradient(135deg, #1A3A5C 0%, #058B84 100%)',
      borderRadius: 10,
      padding: '2.5rem 2rem',
      marginBottom: '2rem',
      color: '#fff',
    }}>
      <h1 style={{ color: '#fff', fontSize: '1.9rem', marginBottom: '0.6rem', marginTop: 0 }}>
        {title}
      </h1>
      <p style={{ color: '#C8EDE9', fontSize: '1.05rem', marginBottom: actions.length ? '1.5rem' : 0, maxWidth: 640 }}>
        {subtitle}
      </p>
      {actions.length > 0 && (
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          {actions.map((a, i) => (
            <a key={i} href={a.href} style={{
              padding: '0.55rem 1.25rem',
              borderRadius: 6,
              fontWeight: 700,
              fontSize: '0.9rem',
              textDecoration: 'none',
              background: i === 0 ? '#fff' : 'transparent',
              color: i === 0 ? '#1A3A5C' : '#fff',
              border: i === 0 ? 'none' : '2px solid #fff',
            }}>
              {a.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Callout box ───────────────────────────────────────────────────────────
export function Callout({ icon, title, type = 'info', children }) {
  const colors = {
    info:    { border: '#058B84', bg: '#EEF3F8', title: '#1A3A5C' },
    warning: { border: '#B91C1C', bg: '#FEF2F2', title: '#991B1B' },
    success: { border: '#059669', bg: '#ECFDF5', title: '#065F46' },
  };
  const c = colors[type] || colors.info;
  return (
    <div style={{
      borderLeft: `4px solid ${c.border}`,
      background: c.bg,
      padding: '1rem 1.25rem',
      borderRadius: '0 8px 8px 0',
      margin: '1.25rem 0',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
        {icon && <Icon name={icon} size={16} color={c.border} />}
        {title && <strong style={{ color: c.title, fontSize: '0.9rem' }}>{title}</strong>}
      </div>
      <div style={{ fontSize: '0.875rem', color: '#374151', lineHeight: 1.6 }}>{children}</div>
    </div>
  );
}
