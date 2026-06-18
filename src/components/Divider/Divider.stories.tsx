import type { Meta, StoryObj } from '@storybook/react-vite';
import { Divider } from './Divider';

const meta: Meta<typeof Divider> = {
  title: 'Components/Divider',
  component: Divider,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof Divider>;

export const Thin: Story = { args: { variant: 'thin' } };
export const Medium: Story = { args: { variant: 'medium' } };
export const Accent: Story = { args: { variant: 'accent' } };

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', padding: '24px', background: '#F0EDE8' }}>
      <Divider variant="thin" />
      <Divider variant="medium" />
      <Divider variant="accent" />
    </div>
  ),
};

export const Vertical: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', height: '48px', padding: '0 24px', background: '#F0EDE8' }}>
      <span style={{ fontFamily: 'Calibri, sans-serif' }}>Section A</span>
      <Divider orientation="vertical" variant="accent" />
      <span style={{ fontFamily: 'Calibri, sans-serif' }}>Section B</span>
    </div>
  ),
};
