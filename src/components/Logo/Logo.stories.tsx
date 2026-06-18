import type { Meta, StoryObj } from '@storybook/react-vite';
import { Logo } from './Logo';

const meta: Meta<typeof Logo> = {
  title: 'Components/Logo',
  component: Logo,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof Logo>;

export const HorizontalBlack: Story = {
  args: { variant: 'horizontal-black', width: 200 },
  parameters: { backgrounds: { default: 'light' } },
};

export const HorizontalWhite: Story = {
  args: { variant: 'horizontal-white', width: 200 },
  parameters: { backgrounds: { default: 'dark' } },
  decorators: [(Story) => <div style={{ background: '#0A0A0A', padding: '32px' }}><Story /></div>],
};

export const IconOnly: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
      <div style={{ background: '#F0EDE8', padding: '16px' }}>
        <Logo variant="icon-only" width={40} />
      </div>
      <div style={{ background: '#0A0A0A', padding: '16px' }}>
        <Logo variant="icon-only" width={40} />
      </div>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', padding: '24px' }}>
      <Logo variant="horizontal-black" width={120} />
      <Logo variant="horizontal-black" width={180} />
      <Logo variant="horizontal-black" width={260} />
    </div>
  ),
};
