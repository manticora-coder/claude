import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from './Badge';

const meta: Meta<typeof Badge> = {
  title: 'Components/Badge',
  component: Badge,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = { args: { children: 'HORROR', variant: 'default' } };
export const Accent: Story = { args: { children: 'CANNES 2026', variant: 'accent' } };
export const Dark: Story = { args: { children: 'GENRE FILM', variant: 'dark' } };
export const Outline: Story = { args: { children: 'SCI-FI', variant: 'outline' } };

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
      <Badge variant="default">HORROR</Badge>
      <Badge variant="accent">CANNES 2026</Badge>
      <Badge variant="dark">GENRE FILM</Badge>
      <Badge variant="outline">SCI-FI</Badge>
      <Badge variant="default">THRILLER</Badge>
      <Badge variant="accent">NEW</Badge>
    </div>
  ),
};
