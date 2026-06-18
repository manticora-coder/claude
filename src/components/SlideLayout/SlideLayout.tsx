import React from 'react';
import '../../tokens/tokens.css';
import { Logo } from '../Logo/Logo';
import { Typography } from '../Typography/Typography';
import { Divider } from '../Divider/Divider';

/* ─── Shared slide wrapper ──────────────────────────────────── */

const SLIDE_RATIO = 9 / 16; // 16:9 landscape

interface SlideWrapperProps {
  bg: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

function SlideWrapper({ bg, children, style }: SlideWrapperProps) {
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        paddingTop: `${SLIDE_RATIO * 100}%`,
        backgroundColor: bg,
        overflow: 'hidden',
        ...style,
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          padding: '48px 64px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {children}
      </div>
    </div>
  );
}

/* ─── RedFooter ─────────────────────────────────────────────── */

function RedFooter() {
  return (
    <div
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '15mm',
        backgroundColor: 'var(--fp-red)',
      }}
    />
  );
}

/* ─── SlideCover ────────────────────────────────────────────── */

export interface SlideCoverProps {
  title: string;
  tagline?: string;
  year?: string | number;
  coBrandLogo?: React.ReactNode;
}

export function SlideCover({ title, tagline = 'COMMUNITY IS KEY', year = 2026, coBrandLogo }: SlideCoverProps) {
  return (
    <SlideWrapper bg="var(--fp-black)">
      <Logo variant="horizontal-white" width={160} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <Typography level="display" color="white" style={{ fontSize: '52px', maxWidth: '80%' }}>
          {title}
        </Typography>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '24px' }}>
          <Divider orientation="vertical" variant="accent" style={{ height: '24px' }} />
          <Typography level="subheading" color="red">{String(year)}</Typography>
        </div>
        <Typography level="caption" color="gray" style={{ marginTop: '16px' }}>
          {tagline}
        </Typography>
      </div>
      {coBrandLogo && (
        <div style={{ marginTop: 'auto', opacity: 0.6 }}>{coBrandLogo}</div>
      )}
    </SlideWrapper>
  );
}

/* ─── SlideContent ──────────────────────────────────────────── */

export interface SlideContentProps {
  title: string;
  year?: string | number;
  children: React.ReactNode;
  showRedFooter?: boolean;
}

export function SlideContent({ title, year = 2026, children, showRedFooter = false }: SlideContentProps) {
  return (
    <SlideWrapper bg="var(--fp-cream)">
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
        <Divider orientation="vertical" variant="accent" style={{ height: '28px', width: '4px' }} />
        <Typography level="h1">{title}</Typography>
        <Typography level="subheading" color="red" style={{ marginLeft: '8px' }}>{String(year)}</Typography>
      </div>
      <div style={{ flex: 1, overflow: 'hidden' }}>{children}</div>
      {showRedFooter && <RedFooter />}
    </SlideWrapper>
  );
}

/* ─── SlideStats ────────────────────────────────────────────── */

export interface StatItem {
  value: string;
  label: string;
  source?: string;
}

export interface SlideStatsProps {
  title: string;
  stats: StatItem[];
  year?: string | number;
}

export function SlideStats({ title, stats, year = 2026 }: SlideStatsProps) {
  return (
    <SlideWrapper bg="var(--fp-cream)">
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
        <Divider orientation="vertical" variant="accent" style={{ height: '28px', width: '4px' }} />
        <Typography level="h1">{title}</Typography>
      </div>
      <div
        style={{
          flex: 1,
          display: 'grid',
          gridTemplateColumns: `repeat(${Math.min(stats.length, 4)}, 1fr)`,
          gap: '24px',
          alignItems: 'center',
        }}
      >
        {stats.map(({ value, label, source }) => (
          <div key={label} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <Typography level="display" color="red" style={{ fontSize: '56px' }}>{value}</Typography>
            <Typography level="subheading">{label}</Typography>
            {source && <Typography level="caption" color="gray">{source}</Typography>}
          </div>
        ))}
      </div>
      <Typography level="caption" color="gray" style={{ marginTop: '16px' }}>
        — Fantastic Pavilion {year}
      </Typography>
    </SlideWrapper>
  );
}

/* ─── SlideSectionBreak ─────────────────────────────────────── */

export interface SlideSectionBreakProps {
  sectionNumber: string | number;
  title: string;
}

export function SlideSectionBreak({ sectionNumber, title }: SlideSectionBreakProps) {
  return (
    <SlideWrapper bg="var(--fp-black)">
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <Typography level="display" color="red" style={{ fontSize: '80px', lineHeight: 1 }}>
          {String(sectionNumber).padStart(2, '0')}
        </Typography>
        <Typography level="h1" color="white" style={{ marginTop: '16px' }}>{title}</Typography>
      </div>
    </SlideWrapper>
  );
}

/* ─── SlideCTA ──────────────────────────────────────────────── */

export interface SlideCTAProps {
  url?: string;
  email?: string;
  year?: string | number;
}

export function SlideCTA({ url = 'fantasticpavilion.com', email = 'info@fantasticpavilion.com', year = 2026 }: SlideCTAProps) {
  return (
    <SlideWrapper bg="var(--fp-black)">
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '24px' }}>
        <Logo variant="horizontal-white" width={200} />
        <Typography level="h2" color="white">{url}</Typography>
        <Typography level="body" color="gray">{email}</Typography>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '8px' }}>
          <Divider orientation="vertical" variant="accent" style={{ height: '20px', width: '3px' }} />
          <Typography level="caption" color="red">{String(year)}</Typography>
        </div>
      </div>
      <Typography level="caption" color="gray" style={{ textAlign: 'center', marginTop: '16px' }}>
        COMMUNITY IS KEY
      </Typography>
    </SlideWrapper>
  );
}

/* ─── SlideTable ────────────────────────────────────────────── */

export interface TableColumn {
  header: string;
  accessor: string;
  highlighted?: boolean;
}

export interface SlideTableProps {
  title: string;
  columns: TableColumn[];
  rows: Record<string, React.ReactNode>[];
  year?: string | number;
}

export function SlideTable({ title, columns, rows }: SlideTableProps) {
  return (
    <SlideWrapper bg="var(--fp-cream)">
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
        <Divider orientation="vertical" variant="accent" style={{ height: '28px', width: '4px' }} />
        <Typography level="h1">{title}</Typography>
      </div>
      <div style={{ flex: 1, overflow: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--fp-font-sans)' }}>
          <thead>
            <tr>
              {columns.map((col) => (
                <th
                  key={col.accessor}
                  style={{
                    backgroundColor: col.highlighted ? 'var(--fp-red)' : 'var(--fp-black)',
                    color: 'var(--fp-white)',
                    padding: '10px 14px',
                    textAlign: 'left',
                    fontSize: '11px',
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    fontWeight: 700,
                  }}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i}>
                {columns.map((col) => (
                  <td
                    key={col.accessor}
                    style={{
                      padding: '10px 14px',
                      fontSize: '12px',
                      borderBottom: 'var(--fp-border-thin)',
                      backgroundColor: col.highlighted ? 'rgba(200,25,26,0.06)' : 'transparent',
                    }}
                  >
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
