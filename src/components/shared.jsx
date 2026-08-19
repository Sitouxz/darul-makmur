/* eslint-disable react-refresh/only-export-components */
import { useEffect, useId, useRef, useState } from 'react';
import { Mail, Menu, Phone, X } from 'lucide-react';
import { PRAYER_TIMES } from '../data';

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
    label: 'Mosque is open - plenty of space',
    dot: 'var(--brand-cream)',
    bg: 'var(--brand-teal)',
    text: 'var(--brand-paper)',
    advice: 'All areas are open. Welcome - there is ample space for prayer.',
    areas: { main: 350, annexe: 80, ladies: 50 },
  },
  filling: {
    label: 'Mosque is filling up - arrive early',
    dot: 'var(--brand-teal)',
    bg: 'var(--brand-yellow)',
    text: 'var(--brand-teal)',
    advice: 'The mosque is getting busy. We recommend arriving 15 minutes early to find a good spot.',
    areas: { main: 820, annexe: 190, ladies: 130 },
  },
  full: {
    label: 'Mosque is at capacity - overflow available',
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
      background: 'var(--brand-teal)',
      color: 'var(--brand-paper)',
      fontSize: 'var(--text-xs)',
      fontFamily: 'var(--font-ui)',
    }}>
      <div style={{ ...containerStyle, display: 'flex', alignItems: 'center', gap: 'var(--space-6)', padding: '8px 24px', flexWrap: 'wrap' }}>
        <span style={{ color: 'var(--brand-cream)', marginRight: 'var(--space-2)', fontWeight: 'var(--weight-regular)' }}>{dateStr}</span>
        <span style={{ color: 'var(--brand-sand)', fontSize: 'var(--text-2xs)', fontWeight: 'var(--weight-regular)' }}>{hijriStr}</span>
        <div style={{ display: 'flex', gap: 'var(--space-6)', marginLeft: 'auto', flexWrap: 'wrap' }}>
          {PRAYER_TIMES.map((prayer) => (
            <span key={prayer.name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
              <span style={{ color: 'var(--brand-sand)', fontSize: 'var(--text-2xs)', fontWeight: 'var(--weight-medium)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{prayer.name}</span>
              <span style={{ color: 'var(--brand-paper)', fontWeight: 'var(--weight-bold)', fontSize: 'var(--text-sm)' }}>{prayer.time}</span>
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
  { key: 'explore', label: 'New Here?' },
  { key: 'programs', label: 'Programs' },
  { key: 'booking', label: 'Facilities' },
  { key: 'directory', label: 'Directory' },
  { key: 'ustaz', label: 'Ask an Ustaz' },
  { key: 'media', label: 'Watch & Visit' },
  { key: 'volunteer', label: 'Volunteer' },
];

/* The full nav no longer fits on one row below this width; collapse it to the menu instead. */
const NAV_COLLAPSE_WIDTH = 1024;

export function DMHeader({ active, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < NAV_COLLAPSE_WIDTH);

  useEffect(() => {
    const onResize = () => {
      const mobile = window.innerWidth < NAV_COLLAPSE_WIDTH;
      setIsMobile(mobile);
      if (!mobile) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const close = (event) => {
      if (!event.target.closest('[data-mobile-nav]')) setMenuOpen(false);
    };
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, [menuOpen]);

  const handleNav = (key) => {
    onNavigate(key);
    setMenuOpen(false);
  };

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      background: 'var(--brand-paper)',
      borderBottom: '1px solid rgba(91, 89, 90, 0.16)',
      boxShadow: 'var(--shadow-xs)',
    }} data-mobile-nav>
      <PrayerTimesBar />
      <div style={{ ...containerStyle, height: 'var(--header-h)', display: 'flex', alignItems: 'center', gap: 'var(--space-8)' }}>
        <button
          onClick={() => handleNav('home')}
          aria-label="Go to homepage"
          style={{ background: 'var(--brand-paper)', border: 'none', borderRadius: 'var(--radius-xs)', padding: 'var(--space-2)', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
        >
          <img
            src="/logo.png"
            alt="Masjid Darul Makmur"
            style={{ width: 138, height: 60, objectFit: 'contain' }}
          />
        </button>

        {!isMobile && (
          <nav style={{ display: 'flex', gap: 'var(--space-1)', marginLeft: 'auto', alignItems: 'center' }}>
            {NAV.map((item) => (
              <button
                key={item.key}
                onClick={() => handleNav(item.key)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  borderRadius: 'var(--radius-xs)',
                  padding: '6px var(--space-3)',
                  fontSize: 'var(--text-sm)',
                  fontFamily: 'var(--font-ui)',
                  fontWeight: active === item.key ? 'var(--weight-medium)' : 'var(--weight-regular)',
                  color: active === item.key ? 'var(--brand-teal)' : 'var(--brand-charcoal)',
                  cursor: 'pointer',
                  transition: 'color var(--dur-fast)',
                  whiteSpace: 'nowrap',
                }}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => handleNav('donate')}
              style={{
                marginLeft: 'var(--space-4)',
                background: 'var(--brand-teal)',
                color: 'var(--brand-paper)',
                border: 'none',
                borderRadius: 'var(--radius-sm)',
                padding: '8px 20px',
                fontSize: 'var(--text-sm)',
                fontFamily: 'var(--font-ui)',
                fontWeight: 'var(--weight-medium)',
                cursor: 'pointer',
                transition: 'background var(--dur-fast)',
              }}
              onMouseEnter={(event) => { event.currentTarget.style.background = 'var(--brand-charcoal)'; }}
              onMouseLeave={(event) => { event.currentTarget.style.background = 'var(--brand-teal)'; }}
            >
              Donate
            </button>
          </nav>
        )}

        {isMobile && (
          <button
            onClick={(event) => { event.stopPropagation(); setMenuOpen((isOpen) => !isOpen); }}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            style={{
              marginLeft: 'auto', background: 'var(--brand-paper)', border: '1px solid rgba(91, 89, 90, 0.32)',
              borderRadius: 'var(--radius-sm)', padding: 8, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              minWidth: 44, minHeight: 44, color: 'var(--brand-charcoal)',
            }}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        )}
      </div>

      {isMobile && menuOpen && (
        <nav style={{
          position: 'absolute', left: 0, right: 0,
          background: 'var(--brand-paper)',
          borderBottom: '1px solid rgba(91, 89, 90, 0.16)',
          boxShadow: 'var(--shadow-md)',
        }}>
          {NAV.map((item) => (
            <button
              key={item.key}
              onClick={() => handleNav(item.key)}
              style={{
                display: 'block', width: '100%',
                background: active === item.key ? 'rgba(20, 89, 87, 0.08)' : 'transparent',
                border: 'none',
                borderBottom: '1px solid rgba(91, 89, 90, 0.08)',
                borderRadius: 'var(--radius-xs)',
                padding: 'var(--space-4) var(--space-6)',
                textAlign: 'left',
                fontSize: 'var(--text-base)',
                fontFamily: 'var(--font-ui)',
                fontWeight: active === item.key ? 'var(--weight-medium)' : 'var(--weight-regular)',
                color: active === item.key ? 'var(--brand-teal)' : 'var(--brand-charcoal)',
                cursor: 'pointer',
              }}
            >
              {item.label}
            </button>
          ))}
          <div style={{ padding: 'var(--space-4) var(--space-6)' }}>
            <button
              onClick={() => handleNav('donate')}
              style={{
                width: '100%', background: 'var(--brand-teal)', color: 'var(--brand-paper)',
                border: 'none', borderRadius: 'var(--radius-sm)',
                padding: 'var(--space-3)', fontSize: 'var(--text-base)',
                fontFamily: 'var(--font-ui)', fontWeight: 'var(--weight-medium)',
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
  const currentStatus = DM_STATUS[status] || DM_STATUS.available;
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
        background: currentStatus.bg,
        color: currentStatus.text,
        border: 'none',
        borderRadius: 'var(--radius-xs)',
        cursor: 'pointer',
        fontSize: 'var(--text-sm)',
        fontFamily: 'var(--font-ui)',
        fontWeight: 'var(--weight-medium)',
      }}
    >
      <span style={{ width: 8, height: 8, borderRadius: '50%', background: currentStatus.dot, display: 'inline-block' }} />
      {currentStatus.label}
      <span style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--weight-regular)', opacity: 0.88, marginLeft: 4 }}>→ View details</span>
    </button>
  );
}

/* ---- Page Intro Band ---- */
export function DMPageIntro({ eyebrow, title, lede, children }) {
  return (
    <section style={{
      background: 'var(--brand-teal)',
      color: 'var(--brand-paper)',
      padding: 'var(--space-24) 0 var(--space-20)',
    }}>
      <div style={containerStyle}>
        {eyebrow && (
          <div style={{
            fontSize: 'var(--text-xs)',
            fontFamily: 'var(--font-ui)',
            fontWeight: 'var(--weight-bold)',
            letterSpacing: 'var(--tracking-label)',
            textTransform: 'uppercase',
            color: 'var(--brand-sand)',
            marginBottom: 'var(--space-3)',
          }}>{eyebrow}</div>
        )}
        <h1 style={{ color: 'var(--brand-paper)', marginBottom: lede ? 'var(--space-4)' : 0, fontSize: 'var(--text-4xl)' }}>{title}</h1>
        {lede && <p style={{ color: 'var(--brand-cream)', fontSize: 'var(--text-lg)', fontWeight: 'var(--weight-regular)', maxWidth: 560, marginBottom: 0 }}>{lede}</p>}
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
          color: 'var(--brand-teal)',
          marginBottom: 'var(--space-2)',
        }}>{eyebrow}</div>
      )}
      <h2 style={{ margin: 0, fontSize: 'var(--text-3xl)' }}>{title}</h2>
      <hr style={{
        width: 56, height: 2, border: 0,
        margin: align === 'center' ? 'var(--space-4) auto' : 'var(--space-4) 0',
        background: 'var(--brand-yellow)',
        borderRadius: 'var(--radius-xs)',
      }} />
    </div>
  );
}

/* ---- Badge ---- */
export function Badge({ children, variant = 'default' }) {
  const styles = {
    default: { background: 'rgba(20, 89, 87, 0.10)', color: 'var(--brand-teal)' },
    gold: { background: 'rgba(254, 182, 22, 0.20)', color: 'var(--brand-charcoal)' },
    gray: { background: 'rgba(91, 89, 90, 0.10)', color: 'var(--brand-charcoal)' },
    full: { background: 'var(--brand-charcoal)', color: 'var(--brand-paper)' },
  };
  return (
    <span style={{
      display: 'inline-block',
      padding: '2px 10px',
      borderRadius: 'var(--radius-xs)',
      fontSize: 'var(--text-xs)',
      fontFamily: 'var(--font-ui)',
      fontWeight: 'var(--weight-medium)',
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
    fontFamily: 'var(--font-ui)', fontWeight: 'var(--weight-medium)',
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
    primary: { background: 'var(--brand-teal)', color: 'var(--brand-paper)' },
    secondary: { background: 'var(--brand-cream)', color: 'var(--brand-teal)' },
    outline: { background: 'transparent', color: 'var(--brand-teal)', border: '1px solid var(--brand-teal)' },
    ghost: { background: 'transparent', color: 'var(--brand-teal)' },
    gold: { background: 'var(--brand-yellow)', color: 'var(--brand-teal)' },
    danger: { background: 'var(--brand-charcoal)', color: 'var(--brand-paper)' },
    white: { background: 'var(--brand-paper)', color: 'var(--brand-teal)' },
    'white-outline': { background: 'transparent', color: 'var(--brand-paper)', border: '1px solid rgba(246, 236, 209, 0.72)' },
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

/* ---- Form controls ---- */
const fieldLabelStyle = {
  fontSize: 'var(--text-sm)',
  fontFamily: 'var(--font-ui)',
  fontWeight: 'var(--weight-bold)',
  color: 'var(--brand-charcoal)',
};

const fieldStyle = {
  padding: '10px var(--space-3)',
  border: '1px solid rgba(91, 89, 90, 0.32)',
  borderRadius: 'var(--radius-sm)',
  fontSize: 'var(--text-base)',
  fontFamily: 'var(--font-body)',
  fontWeight: 'var(--weight-regular)',
  color: 'var(--brand-charcoal)',
  background: 'var(--brand-paper)',
  outline: 'none',
  transition: 'border-color var(--dur-fast), box-shadow var(--dur-fast)',
};

const focusField = (event) => {
  event.target.style.borderColor = 'var(--brand-teal)';
  event.target.style.boxShadow = 'var(--shadow-focus)';
};

const blurField = (event) => {
  event.target.style.borderColor = 'rgba(91, 89, 90, 0.32)';
  event.target.style.boxShadow = 'none';
};

function FieldLabel({ label, required, htmlFor }) {
  if (!label) return null;
  return (
    <label htmlFor={htmlFor} style={fieldLabelStyle}>
      {label}{required && <span aria-hidden="true" style={{ color: 'var(--brand-teal)', marginLeft: 2 }}>*</span>}
    </label>
  );
}

export function Input({ label, value, onChange, placeholder, type = 'text', required }) {
  const id = useId();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
      <FieldLabel label={label} required={required} htmlFor={id} />
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        style={fieldStyle}
        onFocus={focusField}
        onBlur={blurField}
      />
    </div>
  );
}

export function Textarea({ label, value, onChange, placeholder, rows = 4, required }) {
  const id = useId();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
      <FieldLabel label={label} required={required} htmlFor={id} />
      <textarea
        id={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        required={required}
        style={{ ...fieldStyle, resize: 'vertical' }}
        onFocus={focusField}
        onBlur={blurField}
      />
    </div>
  );
}

export function Select({ label, value, onChange, options, required }) {
  const id = useId();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
      <FieldLabel label={label} required={required} htmlFor={id} />
      <select
        id={id}
        value={value}
        onChange={onChange}
        required={required}
        style={{ ...fieldStyle, appearance: 'auto' }}
        onFocus={focusField}
        onBlur={blurField}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
    </div>
  );
}

/* ---- Tabs ---- */
export function Tabs({ tabs, active, onChange, idBase, label = 'Page sections' }) {
  const generatedId = useId().replaceAll(':', '');
  const baseId = idBase || `dm-tabs-${generatedId}`;
  return (
    <div role="tablist" aria-label={label} style={{
      display: 'flex',
      gap: 0,
      borderBottom: '2px solid rgba(91, 89, 90, 0.16)',
      marginBottom: 'var(--space-8)',
    }}>
      {tabs.map((tab) => (
        <button
          key={tab.key}
          type="button"
          role="tab"
          id={`${baseId}-tab-${tab.key}`}
          aria-selected={active === tab.key}
          aria-controls={`${baseId}-panel-${tab.key}`}
          onClick={() => onChange(tab.key)}
          style={{
            background: 'transparent',
            border: 'none',
            borderBottom: active === tab.key ? '2px solid var(--brand-teal)' : '2px solid transparent',
            borderRadius: 'var(--radius-xs)',
            marginBottom: -2,
            padding: 'var(--space-3) var(--space-5)',
            fontSize: 'var(--text-sm)',
            fontFamily: 'var(--font-ui)',
            fontWeight: active === tab.key ? 'var(--weight-medium)' : 'var(--weight-regular)',
            color: active === tab.key ? 'var(--brand-teal)' : 'var(--brand-charcoal)',
            cursor: 'pointer',
            transition: 'color var(--dur-fast)',
          }}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

/* ---- Chip filter ---- */
export function Chip({ children, active, onClick }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      style={{
        padding: '6px 14px',
        borderRadius: 'var(--radius-sm)',
        fontSize: 'var(--text-sm)',
        fontFamily: 'var(--font-ui)',
        fontWeight: 'var(--weight-medium)',
        border: active ? '1px solid var(--brand-teal)' : '1px solid rgba(91, 89, 90, 0.32)',
        background: active ? 'var(--brand-teal)' : 'var(--brand-paper)',
        color: active ? 'var(--brand-paper)' : 'var(--brand-charcoal)',
        cursor: 'pointer',
        transition: 'background var(--dur-fast), color var(--dur-fast)',
      }}
    >
      {children}
    </button>
  );
}

/* ---- Modal ---- */
export function Modal({ open, onClose, title, children, width = 560 }) {
  const dialogRef = useRef(null);
  const previousFocusRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    if (!open) return undefined;

    previousFocusRef.current = document.activeElement;
    dialogRef.current?.focus();

    return () => {
      const previousFocus = previousFocusRef.current;
      if (previousFocus instanceof HTMLElement && document.contains(previousFocus)) previousFocus.focus();
    };
  }, [open]);

  if (!open) return null;

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
      return;
    }

    if (event.key !== 'Tab') return;

    const focusable = [...(dialogRef.current?.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])') ?? [])];
    if (focusable.length === 0) {
      event.preventDefault();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (document.activeElement === dialogRef.current) {
      event.preventDefault();
      first.focus();
    } else if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 1000,
        background: 'rgba(91, 89, 90, 0.64)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 'var(--space-6)',
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onClick={(event) => event.stopPropagation()}
        onKeyDown={handleKeyDown}
        style={{
          background: 'var(--brand-paper)',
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
          borderBottom: '1px solid rgba(91, 89, 90, 0.16)',
        }}>
          <h3 id={titleId} style={{ margin: 0, fontSize: 'var(--text-xl)' }}>{title}</h3>
          <button
            onClick={onClose}
            aria-label="Close dialog"
            style={{ background: 'transparent', border: 'none', borderRadius: 'var(--radius-xs)', fontSize: 20, fontWeight: 'var(--weight-regular)', cursor: 'pointer', color: 'var(--brand-charcoal)', padding: 4 }}
          >×</button>
        </div>
        <div style={{ padding: 'var(--space-6)' }}>{children}</div>
      </div>
    </div>
  );
}

/* ---- Footer ---- */
export function DMFooter({ onNavigate }) {
  return (
    <footer style={{ background: 'var(--brand-teal)', color: 'var(--brand-paper)', padding: 'var(--space-16) 0 var(--space-8)' }}>
      <div style={{ ...containerStyle, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-10)' }}>
        <div>
          <div style={{ width: 164, background: 'var(--brand-cream)', borderRadius: 'var(--radius-xs)', padding: 'var(--space-3)', marginBottom: 'var(--space-4)' }}>
            <img src="/logo.png" alt="" style={{ width: '100%', height: 58, objectFit: 'contain' }} />
          </div>
          <p style={{ color: 'var(--brand-cream)', fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-regular)', lineHeight: 'var(--leading-relaxed)', marginBottom: 0 }}>
            A mosque without borders. Open to Yishun and beyond since 1988 &mdash; whoever you are, whatever you believe.
          </p>
        </div>

        <div>
          <div style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--weight-bold)', letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase', color: 'var(--brand-sand)', marginBottom: 'var(--space-4)' }}>Visit Us</div>
          <p style={{ color: 'var(--brand-cream)', fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-regular)', lineHeight: 1.7, margin: '0 0 var(--space-2)' }}>
            950 Yishun Ave 2<br />Singapore 769099
          </p>
          <p style={{ color: 'var(--brand-cream)', fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-regular)', margin: '0 0 var(--space-1)', display: 'flex', alignItems: 'center', gap: 6 }}>
            <Phone size={13} /> +65 6752 1402
          </p>
          <p style={{ color: 'var(--brand-cream)', fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-regular)', margin: 0, display: 'flex', alignItems: 'center', gap: 6 }}>
            <Mail size={13} /> corporate@darulmakmur.mosque.sg
          </p>
        </div>

        <div>
          <div style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--weight-bold)', letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase', color: 'var(--brand-sand)', marginBottom: 'var(--space-4)' }}>Quick Links</div>
          {[
            ['New to Islam? Start Here', 'explore'],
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
                display: 'block', background: 'transparent', border: 'none', borderRadius: 'var(--radius-xs)', padding: '3px 0',
                color: 'var(--brand-cream)', fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-regular)', cursor: 'pointer',
                textAlign: 'left', transition: 'color var(--dur-fast)',
              }}
              onMouseEnter={(event) => { event.currentTarget.style.color = 'var(--brand-paper)'; }}
              onMouseLeave={(event) => { event.currentTarget.style.color = 'var(--brand-cream)'; }}
            >
              {label}
            </button>
          ))}
        </div>

        <div>
          <div style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--weight-bold)', letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase', color: 'var(--brand-sand)', marginBottom: 'var(--space-4)' }}>Today's Prayers</div>
          {PRAYER_TIMES.map((prayer) => (
            <div key={prayer.name} style={{ display: 'flex', justifyContent: 'space-between', padding: '3px 0', borderBottom: '1px solid rgba(246, 236, 209, 0.16)' }}>
              <span style={{ color: 'var(--brand-cream)', fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-regular)' }}>{prayer.name}</span>
              <span style={{ color: 'var(--brand-paper)', fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-medium)' }}>{prayer.time}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ ...containerStyle, marginTop: 'var(--space-12)', paddingTop: 'var(--space-6)', borderTop: '1px solid rgba(246, 236, 209, 0.20)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
        <p style={{ color: 'var(--brand-sand)', fontSize: 'var(--text-xs)', fontWeight: 'var(--weight-regular)', margin: 0 }}>
          © {new Date().getFullYear()} Masjid Darul Makmur. UEN T08SM0001A. All rights reserved.
        </p>
        <p style={{ color: 'var(--brand-cream)', fontSize: 'var(--text-xs)', fontWeight: 'var(--weight-regular)', margin: 0 }}>
          Registered under Majlis Ugama Islam Singapura (MUIS)
        </p>
      </div>
    </footer>
  );
}
