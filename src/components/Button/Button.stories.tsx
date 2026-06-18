import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: { children: 'REGISTER NOW', variant: 'primary', size: 'md' },
};

export const Secondary: Story = {
  args: { children: 'LEARN MORE', variant: 'secondary', size: 'md' },
};

export const Ghost: Story = {
  render: () => (
    <div style={{ background: '#0A0A0A', padding: '24px' }}>
      <Button variant="ghost">JOIN THE COMMUNITY</Button>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
      <Button size="sm">SMALL</Button>
      <Button size="md">MEDIUM</Button>
      <Button size="lg">LARGE</Button>
    </div>
  ),
};
