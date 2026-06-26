import { SlideSectionBreak } from 'manticora-ds';

export function MarketSection() {
  return (
    <div style={{ width: '800px' }}>
      <SlideSectionBreak sectionNumber={2} title="INTERNATIONAL MARKET STRATEGY" />
    </div>
  );
}

export function ProductionSection() {
  return (
    <div style={{ width: '800px' }}>
      <SlideSectionBreak sectionNumber={3} title="PRODUCTION SLATE 2026" />
    </div>
  );
}
