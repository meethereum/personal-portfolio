import type { ReactNode } from 'react';

interface ViewShellProps {
  catalogNumber: string;
  title: string;
  children: ReactNode;
}

/** Every section gets the same treatment: catalog number + big title, then content. */
export function ViewShell({ catalogNumber, title, children }: ViewShellProps) {
  return (
    <div style={{ minHeight: '100%' }}>
      {/* Header */}
      <div
        style={{
          padding: '28px 28px 20px',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div className="catalog" style={{ marginBottom: 6 }}>{catalogNumber}</div>
        <h1
          className="title-lg"
          style={{ color: 'var(--accent)', transition: 'color 0.7s' }}
        >
          {title}
        </h1>
      </div>

      {/* Content */}
      <div style={{ padding: '24px 28px 48px' }}>
        {children}
      </div>
    </div>
  );
}

/** A 1px divider between content blocks. */
export function Divider() {
  return <div style={{ height: 1, background: 'var(--border)', margin: '20px 0' }} />;
}

/** Uppercase section sub-label. */
export function SubLabel({ children }: { children: ReactNode }) {
  return (
    <div className="label-xs" style={{ marginBottom: 10 }}>
      {children}
    </div>
  );
}

/** Monospace tag pill — no color accent, just bone/ghost. */
export function Tag({ children }: { children: ReactNode }) {
  return (
    <span
      style={{
        fontSize: '0.6rem', letterSpacing: '0.06em',
        padding: '2px 7px',
        border: '1px solid var(--border)',
        borderRadius: 2,
        color: 'var(--lo)',
        background: 'var(--ghost)',
        whiteSpace: 'nowrap',
        fontFamily: 'inherit',
      }}
    >
      {children}
    </span>
  );
}

/** Dark panel card. */
export function Panel({ children, style }: { children: ReactNode; style?: React.CSSProperties }) {
  return (
    <div
      style={{
        background: 'var(--ink-3)',
        border: '1px solid var(--border)',
        borderRadius: 2,
        padding: 16,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/** Cream paper panel — liner notes. */
export function PaperPanel({ children, style }: { children: ReactNode; style?: React.CSSProperties }) {
  return (
    <div
      className="paper"
      style={{
        borderRadius: 2,
        padding: 20,
        color: 'var(--ink)',
        ...style,
      }}
    >
      {children}
    </div>
  );
}
