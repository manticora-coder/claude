import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card } from './Card';
import { Typography } from '../Typography/Typography';
import { Badge } from '../Badge/Badge';

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  render: () => (
    <Card>
      <Badge variant="accent">HORROR</Badge>
      <Typography level="h2" style={{ marginTop: '12px' }}>The Midnight Reel</Typography>
      <Typography level="body" color="gray" style={{ marginTop: '8px' }}>
        A genre-bending thriller from emerging Mexican filmmaker Sofia Ruiz.
      </Typography>
    </Card>
  ),
};

export const Dark: Story = {
  render: () => (
    <Card variant="dark">
      <Badge variant="accent">SCREENING</Badge>
      <Typography level="h2" color="white" style={{ marginTop: '12px' }}>Midnight in Cannes</Typography>
      <Typography level="body" color="gray" style={{ marginTop: '8px' }}>
        Join us for an exclusive genre film screening followed by a networking reception.
      </Typography>
    </Card>
  ),
};

export const Accented: Story = {
  render: () => (
    <Card variant="accented">
      <Typography level="subheading">400+</Typography>
      <Typography level="caption" color="gray" style={{ marginTop: '4px' }}>Industry Professionals</Typography>
    </Card>
  ),
};

export const StatCards: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
      {[
        { num: '400+', label: 'Industry Professionals' },
        { num: '40+', label: 'Countries Represented' },
        { num: '2023', label: 'Founded at Cannes' },
      ].map(({ num, label }) => (
        <Card key={label} variant="accented" padding="md">
          <Typography level="display" color="red" style={{ fontSize: '48px' }}>{num}</Typography>
          <Typography level="caption" color="gray" style={{ marginTop: '8px' }}>{label}</Typography>
        </Card>
      ))}
    </div>
  ),
};
