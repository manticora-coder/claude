import React from 'react';
import '../../tokens/tokens.css';
import { Logo } from '../Logo/Logo';
import { Typography } from '../Typography/Typography';
import { Divider } from '../Divider/Divider';

/* ─── Slide wrapper ─────────────────────────────────────────── */

interface SlideWrapperProps { bg: string; children: React.ReactNode; style?: React.CSSProperties }

function SlideWrapper({ bg, children, style }: SlideWrapperProps) {
  return (
    <div style={{ position: 'relative', width: '100%', paddingTop: `${(9 / 16) * 100}%`, backgroundColor: bg, overflow: 'hidden', ...style }}>
      <div style={{ position: 'absolute', inset: 0, padding: '48px 64px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column' }}>
        {children}
      </div>
    </div>
  );
}

/* Accent bar — left vertical red stripe used in content slides */
function AccentBar() {
  return <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '6px', backgroundColor: 'var(--mm-red)' }} />;
}

/* ─── SlideCover ─── Bloody Red background ─────────────────── */

export interface SlideCoverProps {
  title: string;
  subtitle?: string;
  year?: string | number;
  coBrandLogo?: React.ReactNode;
}

export function SlideCover({ title, subtitle, year = 2026, coBrandLogo }: SlideCoverProps) {
  return (
    <SlideWrapper bg="var(--mm-red)">
      <Logo variant="white" width={160} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <Typography level="display" color="white" style={{ fontSize: '52px', maxWidth: '85%' }}>
          {title}
        </Typography>
        {subtitle && (
          <Typography level="subheading" color="white" style={{ marginTop: '16px', opacity: 0.85 }}>
            {subtitle}
          </Typography>
        )}
        <Typography level="caption" color="white" style={{ marginTop: '24px', opacity: 0.7 }}>
          {String(year)}
        </Typography>
      </div>
      {coBrandLogo && <div style={{ marginTop: 'auto', opacity: 0.7 }}>{coBrandLogo}</div>}
    </SlideWrapper>
  );
}

/* ─── SlideContent ─── White/light gray background ─────────── */

export interface SlideContentProps {
  title: string;
  year?: string | number;
  children: React.ReactNode;
}

export function SlideContent({ title, year = 2026, children }: SlideContentProps) {
  return (
    <SlideWrapper bg="var(--mm-white)" style={{ position: 'relative' }}>
      <AccentBar />
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
        <Typography level="h1" color="black">{title}</Typography>
        <Typography level="subheading" color="red" style={{ marginLeft: '8px' }}>{String(year)}</Typography>
      </div>
      <div style={{ flex: 1, overflow: 'hidden' }}>{children}</div>
    </SlideWrapper>
  );
}

/* ─── SlideStats ─── Light gray background, big red numbers ── */

export interface StatItem { value: string; label: string; source?: string }

export interface SlideStatsProps {
  title: string;
  stats: StatItem[];
}

export function SlideStats({ title, stats }: SlideStatsProps) {
  return (
    <SlideWrapper bg="var(--mm-light-gray)" style={{ position: 'relative' }}>
      <AccentBar />
      <Typography level="h1" color="black" style={{ marginBottom: '32px' }}>{title}</Typography>
      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: `repeat(${Math.min(stats.length, 4)}, 1fr)`, gap: '24px', alignItems: 'center' }}>
        {stats.map(({ value, label, source }) => (
          <div key={label} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <Typography level="display" color="red" style={{ fontSize: '60px' }}>{value}</Typography>
            <Typography level="subheading" color="black">{label}</Typography>
            {source && <Typography level="caption" style={{ color: '#6B6B6B' }}>{source}</Typography>}
          </div>
        ))}
      </div>
    </SlideWrapper>
  );
}

/* ─── SlideSectionBreak ─── Black background ────────────────── */

export interface SlideSectionBreakProps {
  sectionNumber: string | number;
  title: string;
}

export function SlideSectionBreak({ sectionNumber, title }: SlideSectionBreakProps) {
  return (
    <SlideWrapper bg="var(--mm-black)">
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <Typography level="display" color="red" style={{ fontSize: '80px', lineHeight: 1 }}>
          {String(sectionNumber).padStart(2, '0')}
        </Typography>
        <Typography level="h1" color="white" style={{ marginTop: '16px' }}>{title}</Typography>
      </div>
    </SlideWrapper>
  );
}

/* ─── SlideCTA ─── Black background, red footer bar ─────────── */

export interface SlideCTAProps {
  url?: string;
  email?: string;
  year?: string | number;
}

export function SlideCTA({ url = 'manticora.com.mx', email = 'info@manticora.com.mx', year = 2026 }: SlideCTAProps) {
  return (
    <SlideWrapper bg="var(--mm-black)">
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
        <Logo variant="white" width={200} />
        <Divider variant="accent" style={{ width: '80px' }} />
        <Typography level="h1" color="white">{url}</Typography>
        <Typography level="body" color="silver">{email}</Typography>
        <Typography level="caption" color="silver">{String(year)}</Typography>
      </div>
      {/* Red footer bar */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '8px', backgroundColor: 'var(--mm-red)' }} />
    </SlideWrapper>
  );
}

/* ─── SlideTable ─────────────────────────────────────────────── */

export interface TableColumn { header: string; accessor: string; highlighted?: boolean }

export interface SlideTableProps {
  title: string;
  columns: TableColumn[];
  rows: Record<string, React.ReactNode>[];
}

export function SlideTable({ title, columns, rows }: SlideTableProps) {
  return (
    <SlideWrapper bg="var(--mm-white)" style={{ position: 'relative' }}>
      <AccentBar />
      <Typography level="h1" color="black" style={{ marginBottom: '24px' }}>{title}</Typography>
      <div style={{ flex: 1, overflow: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--mm-font-body)' }}>
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col.accessor} style={{
                  backgroundColor: col.highlighted ? 'var(--mm-red)' : 'var(--mm-black)',
                  color: 'var(--mm-white)',
                  padding: '10px 14px',
                  textAlign: 'left',
                  fontSize: '11px',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  fontWeight: 700,
                  fontFamily: 'var(--mm-font-display)',
                }}>
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i}>
                {columns.map((col) => (
                  <td key={col.accessor} style={{
                    padding: '10px 14px',
                    fontSize: '12px',
                    borderBottom: 'var(--mm-border-thin)',
                    backgroundColor: col.highlighted ? 'rgba(224,40,38,0.06)' : 'transparent',
                  }}>
                    {row[col.accessor]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SlideWrapper>
  );
}
