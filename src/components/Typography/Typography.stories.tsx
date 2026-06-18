import type { Meta, StoryObj } from '@storybook/react-vite';
import { Typography } from './Typography';

const meta: Meta<typeof Typography> = {
  title: 'Components/Typography',
  component: Typography,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof Typography>;

export const TypeScale: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', padding: '32px', background: '#F0EDE8' }}>
      <Typography level="display">COMMUNITY IS KEY</Typography>
      <Typography level="h1">FANTASTIC PAVILION 2026</Typography>
      <Typography level="h2">Genre Film at Cannes</Typography>
      <Typography level="subheading">Market Overview</Typography>
      <Typography level="body">Fantastic Pavilion is the first and only dedicated genre film space at the Marché du Film of the Festival de Cannes. Founded in 2023, it serves as the premier business hub for the global horror, thriller, sci-fi, and genre film industry.</Typography>
      <Typography level="caption" color="gray">Cannes, May 2026 · Document confidential</Typography>
      <Typography level="data">$2,400,000 · 40+ countries · 300+ attendees</Typography>
    </div>
  ),
};

export const Display: Story = {
  render: () => (
    <div style={{ background: '#0A0A0A', padding: '48px' }}>
      <Typography level="display" color="white">COMMUNITY IS KEY</Typography>
    </div>
  ),
};

export const Heading1: Story = {
  args: { level: 'h1', children: 'FANTASTIC PAVILION 2026' },
};

export const Body: Story = {
  args: {
    level: 'body',
    children: 'Fantastic Pavilion connects producers, sales agents, distributors, and buyers from across 40+ countries.',
  },
};
