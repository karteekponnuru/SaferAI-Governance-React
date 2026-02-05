import React, { useState } from 'react';
import { colors, spacing, shadow, text, transitions, borderRadius } from '../styles/theme';

// PageShell - Main layout wrapper
export function PageShell({ title, subtitle, children, navItems = [] }) {
  const defaultNavItems = [
    { label: 'Home', href: '/' },
    { label: 'SWAT Queue', href: '/swat/queue' },
    { label: 'Verify', href: '/verify/REQ-1001' }
  ];

  const items = navItems.length > 0 ? navItems : defaultNavItems;

  return (
    <div style={{ background: colors.background, minHeight: '100vh', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", sans-serif' }}>
      {/* Header */}
      <div style={{ background: colors.darkNavy, color: 'white', padding: '16px 24px', borderBottom: `3px solid ${colors.orange}`, position: 'sticky', top: 0, zIndex: 100, boxShadow: shadow.md }}>
        <div style={{ maxWidth: 1400, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 24 }}>
          <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: 0.5, display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 32, height: 32, background: colors.orange, borderRadius: borderRadius.md, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, color: colors.darkNavy }}>S</div>
            SaferAI Governance
          </div>
          <div style={{ background: colors.orange, color: colors.darkNavy, padding: '6px 12px', borderRadius: borderRadius.full, fontWeight: 700, fontSize: 11, letterSpacing: 0.5, textTransform: 'uppercase' }}>
            Amazon SWAT
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 24, alignItems: 'center' }}>
            {items.map((item) => (
              <a key={item.href} href={item.href} style={{ color: 'white', fontWeight: 500, fontSize: 14, textDecoration: 'none', opacity: 0.9 }}>
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ padding: spacing.xl }}>
        <div style={{ maxWidth: 1400, margin: '0 auto' }}>
          {/* Page Header */}
          <header style={{ marginBottom: spacing.xl }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: spacing.lg }}>
              <div>
                <div style={{ ...text.h1, marginBottom: spacing.xs }}>{title}</div>
                {subtitle && <div style={{ ...text.bodySmall, color: colors.muted }}>{subtitle}</div>}
              </div>
              <div style={{ background: colors.darkNavy, color: colors.orange, padding: '8px 16px', borderRadius: borderRadius.lg, fontWeight: 700, fontSize: 12, letterSpacing: 0.5, textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
                Governance Console
              </div>
            </div>
          </header>

          {/* Children */}
          {children}

          {/* Footer */}
          <footer style={{ marginTop: spacing.xxl, paddingTop: spacing.lg, borderTop: `1px solid ${colors.border}`, color: colors.muted, fontSize: 12, textAlign: 'center' }}>
            © OEX Security Workspace and Access Team, 2026
          </footer>
        </div>
      </div>
    </div>
  );
}

// Card Component
export function Card({ title, children, style, icon, highlight = false }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section style={{
      background: colors.white,
      border: `1px solid ${highlight || isHovered ? colors.orange : colors.border}`,
      borderRadius: borderRadius.lg,
      padding: spacing.lg,
      boxShadow: highlight ? shadow.lg : isHovered ? shadow.md : shadow.sm,
      marginBottom: spacing.lg,
      transition: transitions.normal,
      cursor: highlight ? 'default' : 'pointer',
      ...style
    }}
    onMouseEnter={() => !highlight && setIsHovered(true)}
    onMouseLeave={() => !highlight && setIsHovered(false)}
    >
      {title && (
        <div style={{ display: 'flex', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.md }}>
          {icon && <div style={{ fontSize: 18 }}>{icon}</div>}
          <div style={{ ...text.h4, margin: 0 }}>{title}</div>
        </div>
      )}
      {children}
    </section>
  );
}

// Button Component
export function Button({ label, onClick, type = 'button', variant = 'primary', disabled, size = 'md', fullWidth = false }) {
  const [isHovered, setIsHovered] = useState(false);

  const backgrounds = {
    primary: colors.orange,
    secondary: colors.darkNavy,
    danger: colors.danger,
    outline: 'transparent'
  };

  const borders = {
    primary: 'none',
    secondary: 'none',
    danger: 'none',
    outline: `2px solid ${colors.orange}`
  };

  const textColors = {
    primary: 'white',
    secondary: 'white',
    danger: 'white',
    outline: colors.orange
  };

  const paddings = {
    sm: '8px 12px',
    md: '10px 16px',
    lg: '12px 20px'
  };

  const fontSizes = {
    sm: 12,
    md: 14,
    lg: 15
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{
        background: backgrounds[variant],
        color: textColors[variant],
        border: borders[variant],
        padding: paddings[size],
        borderRadius: borderRadius.md,
        fontWeight: 600,
        fontSize: fontSizes[size],
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.6 : 1,
        marginRight: spacing.sm,
        width: fullWidth ? '100%' : 'auto',
        transition: transitions.fast,
        boxShadow: variant === 'primary' ? shadow.sm : 'none',
        display: 'inline-block',
        transform: isHovered && !disabled ? 'translateY(-2px)' : 'translateY(0)'
      }}
      onMouseEnter={() => !disabled && setIsHovered(true)}
      onMouseLeave={() => !disabled && setIsHovered(false)}
    >
      {label}
    </button>
  );
}

// Badge Component
export function Badge({ text, tone = 'neutral', size = 'md' }) {
  const backgrounds = {
    success: colors.successLight,
    warning: colors.warningLight,
    danger: colors.dangerLight,
    info: colors.infoLight,
    neutral: colors.lightGray
  };

  const colorsMap = {
    success: colors.success,
    warning: colors.warning,
    danger: colors.danger,
    info: colors.info,
    neutral: colors.muted
  };

  const paddings = {
    sm: '4px 8px',
    md: '6px 12px',
    lg: '8px 14px'
  };

  const fontSizes = {
    sm: 11,
    md: 12,
    lg: 13
  };

  return (
    <span style={{
      background: backgrounds[tone],
      color: colorsMap[tone],
      padding: paddings[size],
      borderRadius: borderRadius.full,
      fontSize: fontSizes[size],
      fontWeight: 600,
      display: 'inline-block',
      whiteSpace: 'nowrap'
    }}>
      {text}
    </span>
  );
}

// FormGroup Component
export function FormGroup({ label, children, error, required = false }) {
  return (
    <div style={{ marginBottom: spacing.lg }}>
      {label && (
        <label style={{ ...text.label, display: 'block', marginBottom: spacing.sm }}>
          {label}
          {required && <span style={{ color: colors.danger }}>*</span>}
        </label>
      )}
      {children}
      {error && <div style={{ color: colors.danger, fontSize: 12, marginTop: spacing.xs }}>{error}</div>}
    </div>
  );
}

// Input Component
export function Input({ placeholder, value, onChange, type = 'text', disabled = false, error = false }) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      disabled={disabled}
      style={{
        width: '100%',
        padding: `${spacing.sm}px ${spacing.md}px`,
        fontSize: 14,
        border: `1px solid ${error ? colors.danger : isFocused ? colors.orange : colors.border}`,
        borderRadius: borderRadius.md,
        fontFamily: 'inherit',
        boxSizing: 'border-box',
        outline: 'none',
        backgroundColor: disabled ? colors.lightGray : colors.white,
        boxShadow: isFocused && !error ? `0 0 0 3px ${colors.orange}20` : 'none',
        transition: transitions.fast
      }}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
    />
  );
}

// Textarea Component
export function Textarea({ placeholder, value, onChange, disabled = false, error = false, minHeight = 140 }) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <textarea
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      disabled={disabled}
      style={{
        width: '100%',
        minHeight,
        padding: spacing.md,
        borderRadius: borderRadius.md,
        border: `1px solid ${error ? colors.danger : isFocused ? colors.orange : colors.border}`,
        fontFamily: 'monospace',
        fontSize: 13,
        fontWeight: 400,
        lineHeight: 1.6,
        boxSizing: 'border-box',
        outline: 'none',
        transition: transitions.fast,
        resize: 'vertical',
        backgroundColor: disabled ? colors.lightGray : colors.white,
        boxShadow: isFocused && !error ? `0 0 0 3px ${colors.orange}20` : 'none'
      }}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
    />
  );
}

// Select Component
export function Select({ options, value, onChange, placeholder, disabled = false, error = false }) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <select
      value={value}
      onChange={onChange}
      disabled={disabled}
      style={{
        width: '100%',
        padding: `${spacing.sm}px ${spacing.md}px`,
        fontSize: 14,
        border: `1px solid ${error ? colors.danger : isFocused ? colors.orange : colors.border}`,
        borderRadius: borderRadius.md,
        fontFamily: 'inherit',
        boxSizing: 'border-box',
        outline: 'none',
        backgroundColor: colors.white,
        cursor: disabled ? 'not-allowed' : 'pointer',
        appearance: 'none',
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23${colors.darkNavy.substring(1)}' d='M6 9L1 4h10z'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'right 8px center',
        paddingRight: '28px',
        boxShadow: isFocused && !error ? `0 0 0 3px ${colors.orange}20` : 'none',
        transition: transitions.fast
      }}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
    >
      {placeholder && <option value="">{placeholder}</option>}
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}

// Checkbox Component
export function Checkbox({ label, checked, onChange, disabled = false }) {
  return (
    <label style={{ display: 'flex', alignItems: 'center', gap: spacing.sm, cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.6 : 1 }}>
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        style={{ width: 18, height: 18, cursor: disabled ? 'not-allowed' : 'pointer', accentColor: colors.orange }}
      />
      {label && <span style={{ ...text.body }}>{label}</span>}
    </label>
  );
}

// Alert Component
export function Alert({ type = 'info', children, dismissible = false, onDismiss }) {
  const [isVisible, setIsVisible] = useState(true);

  const backgrounds = {
    info: colors.infoLight,
    success: colors.successLight,
    warning: colors.warningLight,
    danger: colors.dangerLight
  };

  const borders = {
    info: colors.info,
    success: colors.success,
    warning: colors.warning,
    danger: colors.danger
  };

  const colorsMap = {
    info: colors.info,
    success: colors.success,
    warning: colors.warning,
    danger: colors.danger
  };

  const icons = {
    info: 'ℹ️',
    success: '✓',
    warning: '⚠️',
    danger: '✕'
  };

  if (!isVisible) return null;

  const handleDismiss = () => {
    setIsVisible(false);
    onDismiss?.();
  };

  return (
    <div style={{
      background: backgrounds[type],
      border: `1px solid ${borders[type]}`,
      borderRadius: borderRadius.lg,
      padding: `${spacing.md}px ${spacing.lg}px`,
      marginBottom: spacing.lg,
      display: 'flex',
      alignItems: 'flex-start',
      gap: spacing.md,
      color: colorsMap[type]
    }}>
      <div style={{ fontSize: 18, flexShrink: 0 }}>{icons[type]}</div>
      <div style={{ flex: 1, ...text.body }}>{children}</div>
      {dismissible && (
        <button
          onClick={handleDismiss}
          style={{
            background: 'none',
            border: 'none',
            color: colorsMap[type],
            cursor: 'pointer',
            fontSize: 18,
            padding: 0,
            flexShrink: 0,
            transition: transitions.fast,
            opacity: 0.7
          }}
          onMouseEnter={(e) => e.target.style.opacity = '1'}
          onMouseLeave={(e) => e.target.style.opacity = '0.7'}
        >
          ✕
        </button>
      )}
    </div>
  );
}

// Table Component
export function Table({ headers, rows, striped = true }) {
  return (
    <div style={{ overflowX: 'auto', borderRadius: borderRadius.lg, border: `1px solid ${colors.border}` }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
        <thead>
          <tr style={{ background: colors.lightGray, borderBottom: `2px solid ${colors.border}` }}>
            {headers.map((header) => (
              <th key={header} style={{ textAlign: 'left', padding: `${spacing.md}px ${spacing.lg}px`, color: colors.black, fontWeight: 700, fontSize: 13, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => (
            <tr key={idx} style={{ borderBottom: `1px solid ${colors.border}`, background: striped && idx % 2 === 1 ? colors.lightGray : colors.white }}>
              {row.map((cell, cellIdx) => (
                <td key={cellIdx} style={{ padding: `${spacing.md}px ${spacing.lg}px`, color: colors.black, fontSize: 14 }}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Divider Component
export function Divider({ style }) {
  return <div style={{ height: 1, background: colors.border, margin: `${spacing.md}px 0`, ...style }} />;
}

// Toolbar Component
export function Toolbar({ children }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: spacing.md,
      padding: `${spacing.md}px ${spacing.lg}px`,
      background: colors.white,
      border: `1px solid ${colors.border}`,
      borderRadius: borderRadius.lg,
      boxShadow: shadow.sm,
      marginBottom: spacing.lg,
      flexWrap: 'wrap'
    }}>
      {children}
    </div>
  );
}
