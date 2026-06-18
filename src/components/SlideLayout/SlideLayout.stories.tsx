import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  SlideCover,
  SlideContent,
  SlideStats,
  SlideSectionBreak,
  SlideCTA,
  SlideTable,
} from './SlideLayout';
import { Typography } from '../Typography/Typography';

const meta: Meta = {
  title: 'SlideLayout',
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
};
export default meta;

export const Cover: StoryObj = {
  render: () => (
    <div style={{ maxWidth: '800px' }}>
      <SlideCover title="Fantastic Pavilion at Cannes 2026" tagline="COMMUNITY IS KEY" year={2026} />
    </div>
  ),
};

export const Content: StoryObj = {
  render: () => (
    <div style={{ maxWidth: '800px' }}>
      <SlideContent title="WHO WE ARE" year={2026} showRedFooter>
        <Typography level="body">
          Fantastic Pavilion is the first and only dedicated genre film space at the
          Marché du Film of the Festival de Cannes. Founded in 2023, it serves as
          the premier business hub for the global horror, thriller, sci-fi, and
          genre film industry.
        </Typography>
        <Typography level="body" style={{ marginTop: '16px' }}>
          Under the tagline "Community is Key," Fantastic Pavilion connects
          producers, sales agents, distributors, and buyers from across 40+ countries.
        </Typography>
      </SlideContent>
    </div>
  ),
};

export const Stats: StoryObj = {
  render: () => (
    <div style={{ maxWidth: '800px' }}>
      <SlideStats
        title="BY THE NUMBERS"
        year={2026}
        stats={[
          { value: '400+', label: 'Industry Professionals', source: 'Cannes 2025' },
          { value: '40+', label: 'Countries', source: 'Cannes 2025' },
          { value: '3', label: 'Editions', source: '2023–2025' },
        ]}
      />
    </div>
  ),
};

export const SectionBreak: StoryObj = {
  render: () => (
    <div style={{ maxWidth: '800px' }}>
      <SlideSectionBreak sectionNumber={1} title="OUR STORY" />
    </div>
  ),
};

export const CTA: StoryObj = {
  render: () => (
    <div style={{ maxWidth: '800px' }}>
      <SlideCTA url="fantasticpavilion.com" email="info@fantasticpavilion.com" year={2026} />
    </div>
  ),
};

export const Table: StoryObj = {
  render: () => (
    <div style={{ maxWidth: '800px' }}>
      <SlideTable
        title="SPONSORSHIP PACKAGES"
        year={2026}
        columns={[
          { header: 'Package', accessor: 'package' },
          { header: 'Visibility', accessor: 'visibility' },
          { header: 'Investment', accessor: 'investment', highlighted: true },
          { header: 'Availability', accessor: 'availability' },
        ]}
        rows={[
          { package: 'Presenting Sponsor', visibility: 'All materials', investment: '€12,000', availability: '1 spot' },
          { package: 'Gold Sponsor', visibility: 'Key placements', investment: '€6,000', availability: '3 spots' },
          { package: 'Supporting Sponsor', visibility: 'Credit + digital', investment: '€2,500', availability: '6 spots' },
          { package: 'Community Partner', visibility: 'Digital only', investment: '€800', availability: 'Open' },
        ]}
      />
    </div>
  ),
};
