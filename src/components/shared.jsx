import { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { PRAYER_TIMES, MOSQUE_INFO } from '../data';

/* ---- Islamic geometric ornament (khatam construction) ---- */
export function IslamicStar({ size = 300, color = '#fff', opacity = 0.07, style: extraStyle = {} }) {
  const c = size / 2;
  const R = size * 0.433;
  const r = size * 0.331;
  const rc = size * 0.073;
  const sq1 = [0, 90, 180, 270].map(deg => { const a = deg * Math.PI / 180; return `${c + R * Math.cos(a)},${c + R * Math.sin(a)}`; }).join(' ');
  const sq2 = [45, 135, 225, 315].map(deg => { const a = deg * Math.PI / 180; return `${c + R * Math.cos(a)},${c + R * Math.sin(a)}`; }).join(' ');
  const oct = [22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map(deg => { const a = deg * Math.PI / 180; return `${c + r * Math.cos(a)},${c + r * Math.sin(a)}`; }).join(' ');
  const spokes = [22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map(deg => {
    const a = deg * Math.PI / 180;
    return <line key={deg} x1={c} y1={c} x2={c + r * Math.cos(a)} y2={c + r * Math.sin(a)} stroke={color} strokeWidth={size * 0.004} />;
  });
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true"
      style={{ pointerEvents: 'none', opacity, display: 'block', ...extraStyle }} xmlns="http://www.w3.org/2000/svg">
      <g fill="none" stroke={color} strokeWidth={size * 0.004}>
        <circle cx={c} cy={c} r={R} />
        <polygon points={sq1} />
        <polygon points={sq2} />
        <polygon points={oct} />
        <circle cx={c} cy={c} r={r} />
        {spokes}
        <circle cx={c} cy={c} r={rc} />
      </g>
    </svg>
  );
}

/* ---- Layout helpers ---- */
export const containerStyle = {
  maxWidth: 'var(--container)',
  margin: '0 auto',
  paddingLeft: 'var(--space-6)',
  paddingRight: 'var(--space-6)',
};

/* ---- Capacity / Status config ---- */
export const DM_STATUS = {
  available: {
    label: 'Mosque is open — plenty of space',
    dot: 'var(--green-400)',
    bg: 'var(--green-600)',
    text: '#fff',
    advice: 'All areas are open. Welcome — there is ample space for prayer.',
    areas: { main: 350, annexe: 80, ladies: 50 },
  },
  filling: {
    label: 'Mosque is filling up — arrive early',
    dot: 'var(--gold-300)',
    bg: '#7a5800',
    text: '#fff',
    advice: 'The mosque is getting busy. We recommend arriving 15 minutes early to find a good spot.',
    areas: { main: 820, annexe: 190, ladies: 130 },
  },
  full: {
    label: 'Mosque is at capacity — overflow available',
    dot: 'var(--brand-yellow)',
    bg: 'var(--brand-charcoal)',
    text: 'var(--brand-paper)',
    advice: 'The main hall is full. Overflow prayer space is available in the car park.',
    areas: { main: 1100, annexe: 250, ladies: 180 },
  },
};

export const DM_AREAS = [
  { key: 'main', label: 'Main Prayer Hall', capacity: 1100 },
  { key: 'annexe', label: 'Annexe', capacity: 250 },
  { key: 'ladies', label: 'Ladies\' Section', capacity: 180 },
];

/* ---- Prayer Times Bar ---- */
export function PrayerTimesBar() {
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-SG', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const hijriStr = '14 Dhul-Hijjah 1446';

  return (
    <div style={{
      background: 'var(--green-700)',
      color: '#fff',
      fontSize: 'var(--text-xs)',
      fontFamily: 'var(--font-ui)',
    }}>
      <div style={{ ...containerStyle, display: 'flex', alignItems: 'center', gap: 'var(--space-6)', padding: '8px 24px', flexWrap: 'wrap' }}>
        <span style={{ color: 'var(--green-200)', marginRight: 'var(--space-2)' }}>{dateStr}</span>
        <span style={{ color: 'var(--green-300)', fontSize: 'var(--text-2xs)' }}>{hijriStr}</span>
        <div style={{ display: 'flex', gap: 'var(--space-6)', marginLeft: 'auto', flexWrap: 'wrap' }}>
          {PRAYER_TIMES.map(p => (
            <span key={p.name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
              <span style={{ color: 'var(--green-300)', fontSize: 'var(--text-2xs)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{p.name}</span>
              <span style={{ fontWeight: 'var(--weight-semibold)', fontSize: 'var(--text-sm)' }}>{p.time}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---- Header ---- */
const NAV = [
  { key: 'home', label: 'Home' },
  { key: 'programs', label: 'Programs' },
  { key: 'booking', label: 'Facilities' },
  { key: 'directory', label: 'Directory' },
  { key: 'ustaz', label: 'Ask an Ustaz' },
  { key: 'media', label: 'Watch & Visit' },
  { key: 'volunteer', label: 'Volunteer' },
];

export function DMHeader({ active, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);

  useEffect(() => {
    const onResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (!mobile) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (e) => {
      if (!e.target.closest('[data-mobile-nav]')) setMenuOpen(false);
    };
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, [menuOpen]);

  const handleNav = (key) => { onNavigate(key); setMenuOpen(false); };

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      background: '#fff',
      borderBottom: '1px solid var(--gray-100)',
      boxShadow: 'var(--shadow-sm)',
    }} data-mobile-nav>
      <PrayerTimesBar />
      <div style={{ ...containerStyle, height: 'var(--header-h)', display: 'flex', alignItems: 'center', gap: 'var(--space-8)' }}>
        {/* Logo */}
        <button
          onClick={() => handleNav('home')}
          aria-label="Go to homepage"
          style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}
        >
          <img
            src="/logo.png"
            alt="Masjid Darul Makmur"
            style={{ width: 48, height: 48, objectFit: 'contain' }}
          />
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-base)', color: 'var(--ink)', lineHeight: 1.2, letterSpacing: '-0.02em' }}>Darul Makmur</div>
            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--gray-500)', letterSpacing: '0.04em' }}>Masjid • Yishun</div>
          </div>
        </button>

        {/* Desktop nav */}
        {!isMobile && (
          <nav style={{ display: 'flex', gap: 'var(--space-1)', marginLeft: 'auto', alignItems: 'center' }}>
            {NAV.map(n => (
              <button
                key={n.key}
                onClick={() => handleNav(n.key)}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: '6px var(--space-3)',
                  fontSize: 'var(--text-sm)',
                  fontFamily: 'var(--font-ui)',
                  fontWeight: active === n.key ? 'var(--weight-semibold)' : 'var(--weight-regular)',
                  color: active === n.key ? 'var(--green-600)' : 'var(--gray-600)',
                  borderRadius: 'var(--radius-sm)',
                  cursor: 'pointer',
                  transition: 'color var(--dur-fast)',
                  whiteSpace: 'nowrap',
                }}
              >
                {n.label}
              </button>
            ))}
            <button
              onClick={() => handleNav('donate')}
              style={{
                marginLeft: 'var(--space-4)',
                background: 'var(--green-600)',
                color: '#fff',
                border: 'none',
                borderRadius: 'var(--radius-sm)',
                padding: '8px 20px',
                fontSize: 'var(--text-sm)',
                fontFamily: 'var(--font-ui)',
                fontWeight: 'var(--weight-semibold)',
                cursor: 'pointer',
                transition: 'background var(--dur-fast)',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--green-700)'}
              onMouseLeave={e => e.currentTarget.style.background = 'var(--green-600)'}
            >
              Donate
            </button>
          </nav>
        )}

        {/* Mobile hamburger */}
        {isMobile && (
          <button
            onClick={e => { e.stopPropagation(); setMenuOpen(m => !m); }}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            style={{
              marginLeft: 'auto', background: 'none', border: '1px solid var(--gray-200)',
              borderRadius: 'var(--radius-sm)', padding: 8, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              minWidth: 44, minHeight: 44, color: 'var(--ink)',
            }}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        )}
      </div>

      {/* Mobile menu drawer */}
      {isMobile && menuOpen && (
        <nav style={{
          position: 'absolute', left: 0, right: 0,
          background: '#fff',
          borderBottom: '1px solid var(--gray-100)',
          boxShadow: 'var(--shadow-md)',
        }}>
          {NAV.map(n => (
            <button
              key={n.key}
              onClick={() => handleNav(n.key)}
              style={{
                display: 'block', width: '100%',
                background: active === n.key ? 'var(--green-50)' : 'transparent',
                border: 'none',
                borderBottom: '1px solid var(--gray-50)',
                padding: 'var(--space-4) var(--space-6)',
                textAlign: 'left',
                fontSize: 'var(--text-base)',
                fontFamily: 'var(--font-ui)',
                fontWeight: active === n.key ? 'var(--weight-semibold)' : 'var(--weight-regular)',
                color: active === n.key ? 'var(--green-600)' : 'var(--ink)',
                cursor: 'pointer',
              }}
            >
              {n.label}
            </button>
          ))}
          <div style={{ padding: 'var(--space-4) var(--space-6)' }}>
            <button
              onClick={() => handleNav('donate')}
              style={{
                width: '100%', background: 'var(--green-600)', color: '#fff',
                border: 'none', borderRadius: 'var(--radius-sm)',
                padding: 'var(--space-3)', fontSize: 'var(--text-base)',
                fontFamily: 'var(--font-ui)', fontWeight: 'var(--weight-semibold)',
                cursor: 'pointer',
              }}
            >
              Donate
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}

/* ---- Capacity Strip ---- */
export function DMCapacityStrip({ status, onNavigate }) {
  const s = DM_STATUS[status] || DM_STATUS.available;
  return (
    <button
      onClick={() => onNavigate('capacity')}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 'var(--space-2)',
        width: '100%',
        padding: '10px var(--space-6)',
        background: s.bg,
        color: s.text,
        border: 'none',
        cursor: 'pointer',
        fontSize: 'var(--text-sm)',
        fontFamily: 'var(--font-ui)',
        fontWeight: 'var(--weight-semibold)',
      }}
    >
      <span style={{ width: 8, height: 8, borderRadius: '50%', background: s.dot, display: 'inline-block' }} />
      {s.label}
      <span style={{ fontSize: 'var(--text-xs)', opacity: 0.8, marginLeft: 4 }}>→ View details</span>
    </button>
  );
}

/* ---- Page Intro Band ---- */
export function DMPageIntro({ eyebrow, title, lede, children, image, bgPosition = 'center 40%' }) {
  return (
    <section style={{
      background: 'var(--surface-deep)',
      color: '#fff',
      padding: 'var(--space-16) 0 var(--space-12)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {image && <>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(${image})`, backgroundSize: 'cover', backgroundPosition: bgPosition, backgroundRepeat: 'no-repeat' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(14,44,18,0.98) 0%, rgba(14,44,18,0.97) 42%, rgba(14,44,18,0.78) 62%, rgba(14,44,18,0.48) 100%)' }} />
      </>}
      <IslamicStar size={280} opacity={0.07} style={{ position: 'absolute', right: -20, top: '50%', transform: 'translateY(-50%)' }} />
      <div style={{ ...containerStyle, position: 'relative' }}>
        {eyebrow && (
          <div style={{
            fontSize: 'var(--text-xs)',
            fontFamily: 'var(--font-ui)',
            fontWeight: 'var(--weight-bold)',
            letterSpacing: 'var(--tracking-label)',
            textTransform: 'uppercase',
            color: 'var(--green-300)',
            marginBottom: 'var(--space-3)',
          }}>{eyebrow}</div>
        )}
        <h1 style={{ color: '#fff', marginBottom: lede ? 'var(--space-4)' : 0, fontSize: 'var(--text-4xl)' }}>{title}</h1>
        {lede && <p style={{ color: 'var(--green-200)', fontSize: 'var(--text-lg)', maxWidth: 560, marginBottom: 0 }}>{lede}</p>}
        {children}
      </div>
    </section>
  );
}

/* ---- Section Heading ---- */
export function SectionHeading({ eyebrow, title, align = 'left' }) {
  return (
    <div style={{ textAlign: align, marginBottom: 'var(--space-8)' }}>
      {eyebrow && (
        <div style={{
          fontSize: 'var(--text-xs)',
          fontFamily: 'var(--font-ui)',
          fontWeight: 'var(--weight-bold)',
          letterSpacing: 'var(--tracking-label)',
          textTransform: 'uppercase',
          color: 'var(--color-primary-strong)',
          marginBottom: 'var(--space-2)',
        }}>{eyebrow}</div>
      )}
      <h2 style={{ margin: 0, fontSize: 'var(--text-3xl)' }}>{title}</h2>
      <hr style={{
        width: 56, height: 3, border: 0,
        margin: align === 'center' ? 'var(--space-4) auto' : 'var(--space-4) 0',
        background: 'var(--color-primary)',
        borderRadius: 'var(--radius-pill)',
      }} />
    </div>
  );
}

/* ---- Badge ---- */
export function Badge({ children, variant = 'default' }) {
  const styles = {
    default: { background: 'var(--green-50)', color: 'var(--green-700)' },
    gold: { background: 'var(--gold-100)', color: '#7a5800' },
    gray: { background: 'var(--gray-100)', color: 'var(--gray-600)' },
    full: { background: '#fde8e6', color: 'var(--danger)' },
  };
  return (
    <span style={{
      display: 'inline-block',
      padding: '2px 10px',
      borderRadius: 'var(--radius-pill)',
      fontSize: 'var(--text-xs)',
      fontFamily: 'var(--font-ui)',
      fontWeight: 'var(--weight-semibold)',
      ...styles[variant],
    }}>
      {children}
    </span>
  );
}

/* ---- Button ---- */
export function Button({ children, variant = 'primary', size = 'md', onClick, disabled, style: extraStyle }) {
  const base = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6,
    fontFamily: 'var(--font-ui)', fontWeight: 'var(--weight-semibold)',
    borderRadius: 'var(--radius-sm)', border: 'none', cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'background var(--dur-fast), opacity var(--dur-fast)',
    opacity: disabled ? 0.6 : 1,
  };
  const sizes = {
    sm: { padding: '6px 14px', fontSize: 'var(--text-sm)' },
    md: { padding: '10px 20px', fontSize: 'var(--text-sm)' },
    lg: { padding: '14px 28px', fontSize: 'var(--text-base)' },
  };
  const variants = {
    primary: { background: 'var(--green-600)', color: '#fff' },
    secondary: { background: 'var(--green-50)', color: 'var(--green-700)' },
    outline: { background: 'transparent', color: 'var(--green-600)', border: '1.5px solid var(--green-300)' },
    ghost: { background: 'transparent', color: 'var(--green-600)' },
    gold: { background: 'var(--gold-300)', color: '#3d2c00' },
    danger: { background: 'var(--danger)', color: '#fff' },
    white: { background: '#fff', color: 'var(--green-700)' },
    'white-outline': { background: 'transparent', color: '#fff', border: '1.5px solid rgba(255,255,255,0.5)' },
  };
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{ ...base, ...sizes[size], ...variants[variant], ...extraStyle }}
    >
      {children}
    </button>
  );
}

/* ---- Input ---- */
export function Input({ label, value, onChange, placeholder, type = 'text', required }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
      {label && (
        <label style={{ fontSize: 'var(--text-sm)', fontFamily: 'var(--font-ui)', fontWeight: 'var(--weight-semibold)', color: 'var(--ink)' }}>
          {label}{required && <span style={{ color: 'var(--danger)', marginLeft: 2 }}>*</span>}
        </label>
      )}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        style={{
          padding: '10px var(--space-3)',
          border: '1px solid var(--gray-200)',
          borderRadius: 'var(--radius-sm)',
          fontSize: 'var(--text-base)',
          fontFamily: 'var(--font-body)',
          color: 'var(--ink)',
          background: '#fff',
          outline: 'none',
          transition: 'border-color var(--dur-fast), box-shadow var(--dur-fast)',
        }}
        onFocus={e => { e.target.style.borderColor = 'var(--sky-300)'; e.target.style.boxShadow = 'var(--shadow-focus)'; }}
        onBlur={e => { e.target.style.borderColor = 'var(--gray-200)'; e.target.style.boxShadow = 'none'; }}
      />
    </div>
  );
}

/* ---- Textarea ---- */
export function Textarea({ label, value, onChange, placeholder, rows = 4, required }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
      {label && (
        <label style={{ fontSize: 'var(--text-sm)', fontFamily: 'var(--font-ui)', fontWeight: 'var(--weight-semibold)', color: 'var(--ink)' }}>
          {label}{required && <span style={{ color: 'var(--danger)', marginLeft: 2 }}>*</span>}
        </label>
      )}
      <textarea
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        required={required}
        style={{
          padding: '10px var(--space-3)',
          border: '1px solid var(--gray-200)',
          borderRadius: 'var(--radius-sm)',
          fontSize: 'var(--text-base)',
          fontFamily: 'var(--font-body)',
          color: 'var(--ink)',
          background: '#fff',
          outline: 'none',
          resize: 'vertical',
          transition: 'border-color var(--dur-fast), box-shadow var(--dur-fast)',
        }}
        onFocus={e => { e.target.style.borderColor = 'var(--sky-300)'; e.target.style.boxShadow = 'var(--shadow-focus)'; }}
        onBlur={e => { e.target.style.borderColor = 'var(--gray-200)'; e.target.style.boxShadow = 'none'; }}
      />
    </div>
  );
}

/* ---- Select ---- */
export function Select({ label, value, onChange, options, required }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
      {label && (
        <label style={{ fontSize: 'var(--text-sm)', fontFamily: 'var(--font-ui)', fontWeight: 'var(--weight-semibold)', color: 'var(--ink)' }}>
          {label}{required && <span style={{ color: 'var(--danger)', marginLeft: 2 }}>*</span>}
        </label>
      )}
      <select
        value={value}
        onChange={onChange}
        required={required}
        style={{
          padding: '10px var(--space-3)',
          border: '1px solid var(--gray-200)',
          borderRadius: 'var(--radius-sm)',
          fontSize: 'var(--text-base)',
          fontFamily: 'var(--font-body)',
          color: 'var(--ink)',
          background: '#fff',
          outline: 'none',
          appearance: 'auto',
        }}
      >
        {options.map(o => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </div>
  );
}

/* ---- Tabs ---- */
export function Tabs({ tabs, active, onChange }) {
  return (
    <div style={{
      display: 'flex',
      gap: 0,
      borderBottom: '2px solid var(--gray-100)',
      marginBottom: 'var(--space-8)',
    }}>
      {tabs.map(t => (
        <button
          key={t.key}
          onClick={() => onChange(t.key)}
          style={{
            background: 'none',
            border: 'none',
            borderBottom: active === t.key ? '2px solid var(--green-600)' : '2px solid transparent',
            marginBottom: -2,
            padding: 'var(--space-3) var(--space-5)',
            fontSize: 'var(--text-sm)',
            fontFamily: 'var(--font-ui)',
            fontWeight: active === t.key ? 'var(--weight-semibold)' : 'var(--weight-regular)',
            color: active === t.key ? 'var(--green-600)' : 'var(--gray-500)',
            cursor: 'pointer',
            transition: 'color var(--dur-fast)',
          }}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}

/* ---- Chip filter ---- */
export function Chip({ children, active, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: '6px 14px',
        borderRadius: 'var(--radius-pill)',
        fontSize: 'var(--text-sm)',
        fontFamily: 'var(--font-ui)',
        fontWeight: 'var(--weight-semibold)',
        border: active ? 'none' : '1px solid var(--gray-200)',
        background: active ? 'var(--green-600)' : '#fff',
        color: active ? '#fff' : 'var(--gray-600)',
        cursor: 'pointer',
        transition: 'all var(--dur-fast)',
      }}
    >
      {children}
    </button>
  );
}

/* ---- Modal ---- */
export function Modal({ open, onClose, title, children, width = 560 }) {
  if (!open) return null;
  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 1000,
        background: 'rgba(0,0,0,0.5)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 'var(--space-6)',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: '#fff',
          borderRadius: 'var(--radius-md)',
          width: '100%',
          maxWidth: width,
          maxHeight: '90vh',
          overflowY: 'auto',
          boxShadow: 'var(--shadow-lg)',
        }}
      >
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: 'var(--space-6)',
          borderBottom: '1px solid var(--gray-100)',
        }}>
          <h3 style={{ margin: 0, fontSize: 'var(--text-xl)' }}>{title}</h3>
          <button
            onClick={onClose}
            style={{ background: 'none', border: 'none', fontSize: 20, cursor: 'pointer', color: 'var(--gray-400)', padding: 4 }}
          >✕</button>
        </div>
        <div style={{ padding: 'var(--space-6)' }}>{children}</div>
      </div>
    </div>
  );
}

/* ---- Footer ---- */
export function DMFooter({ onNavigate }) {
  return (
    <footer style={{ background: 'var(--green-600)', color: '#fff', padding: 'var(--space-16) 0 var(--space-8)' }}>
      <div style={{ ...containerStyle, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-10)' }}>
        {/* Brand */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-4)' }}>
            <div style={{ width: 52, height: 52, background: '#fff', borderRadius: 'var(--radius-sm)', padding: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <img src="/logo.png" alt="" style={{ width: 44, height: 44, objectFit: 'contain' }} />
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: 'var(--text-base)', color: '#fff', letterSpacing: '-0.02em' }}>Darul Makmur</div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--gold-300)', letterSpacing: '0.06em', textTransform: 'uppercase', fontWeight: 500 }}>A Home for Spiritual Growth</div>
            </div>
          </div>
          <p style={{ color: 'var(--green-200)', fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)', marginBottom: 0 }}>
            Serving the Yishun community and beyond since 1988.
          </p>
        </div>

        {/* Address */}
        <div>
          <div style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--weight-bold)', letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase', color: 'var(--green-300)', marginBottom: 'var(--space-4)' }}>Visit Us</div>
          <p style={{ color: 'var(--green-100)', fontSize: 'var(--text-sm)', lineHeight: 1.7, margin: '0 0 var(--space-2)' }}>
            950 Yishun Ave 2<br />Singapore 769099
          </p>
          <p style={{ color: 'var(--green-200)', fontSize: 'var(--text-sm)', margin: '0 0 var(--space-1)', display: 'flex', alignItems: 'center', gap: 6 }}>
            <Phone size={13} /> +65 6752 1402
          </p>
          <p style={{ color: 'var(--green-200)', fontSize: 'var(--text-sm)', margin: 0, display: 'flex', alignItems: 'center', gap: 6 }}>
            <Mail size={13} /> corporate@darulmakmur.mosque.sg
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <div style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--weight-bold)', letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase', color: 'var(--green-300)', marginBottom: 'var(--space-4)' }}>Quick Links</div>
          {[
            ['Programs & Classes', 'programs'],
            ['Book a Facility', 'booking'],
            ['Halal Directory', 'directory'],
            ['Ask an Ustaz', 'ustaz'],
            ['Watch Live', 'media'],
            ['Volunteer With Us', 'volunteer'],
            ['Donate / Zakat', 'donate'],
          ].map(([label, key]) => (
            <button
              key={key}
              onClick={() => onNavigate(key)}
              style={{
                display: 'block', background: 'none', border: 'none', padding: '3px 0',
                color: 'var(--green-200)', fontSize: 'var(--text-sm)', cursor: 'pointer',
                textAlign: 'left',
                transition: 'color var(--dur-fast)',
              }}
              onMouseEnter={e => e.target.style.color = '#fff'}
              onMouseLeave={e => e.target.style.color = 'var(--green-200)'}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Prayer times quick ref */}
        <div>
          <div style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--weight-bold)', letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase', color: 'var(--green-300)', marginBottom: 'var(--space-4)' }}>Today's Prayers</div>
          {PRAYER_TIMES.map(p => (
            <div key={p.name} style={{ display: 'flex', justifyContent: 'space-between', padding: '3px 0', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
              <span style={{ color: 'var(--green-200)', fontSize: 'var(--text-sm)' }}>{p.name}</span>
              <span style={{ color: '#fff', fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-semibold)' }}>{p.time}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ ...containerStyle, marginTop: 'var(--space-12)', paddingTop: 'var(--space-6)', borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
        <p style={{ color: 'var(--green-300)', fontSize: 'var(--text-xs)', margin: 0 }}>
          © {new Date().getFullYear()} Masjid Darul Makmur. UEN T08SM0001A. All rights reserved.
        </p>
        <p style={{ color: 'var(--green-400)', fontSize: 'var(--text-xs)', margin: 0 }}>
          Registered under Majlis Ugama Islam Singapura (MUIS)
        </p>
      </div>
    </footer>
  );
}
