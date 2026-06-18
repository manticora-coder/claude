import type { Meta, StoryObj } from '@storybook/react-vite';
import { SocialFrame } from './SocialFrame';

const meta: Meta<typeof SocialFrame> = {
  title: 'Components/SocialFrame',
  component: SocialFrame,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof SocialFrame>;

export const InstagramSquare: Story = {
  args: {
    platform: 'instagram-square',
    theme: 'dark',
    headline: 'GENRE FILM AT CANNES',
    subline: 'May 13–22, 2026 · Riviera Hall',
    badge: 'CANNES 2026',
  },
};

export const InstagramStory: Story = {
  args: {
    platform: 'instagram-story',
    theme: 'dark',
    headline: 'COMMUNITY IS KEY',
    subline: 'Fantastic Pavilion · Marché du Film',
    badge: 'REGISTER NOW',
    logoPosition: 'top-left',
  },
};

export const LinkedInPost: Story = {
  args: {
    platform: 'linkedin-post',
    theme: 'light',
    headline: 'FANTASTIC PAVILION AT CANNES 2026',
    subline: 'The industry hub for horror, thriller, sci-fi & genre film',
    badge: 'OPEN FOR REGISTRATION',
  },
};

export const AllFormats: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', padding: '16px' }}>
      {(['instagram-square', 'instagram-portrait', 'instagram-story', 'facebook-post', 'linkedin-post', 'x-post'] as const).map((p) => (
        <SocialFrame
          key={p}
          platform={p}
          theme="dark"
          headline="FANTASTIC PAVILION"
          subline="Cannes · May 2026"
          badge="2026"
        />
      ))}
    </div>
  ),
};
