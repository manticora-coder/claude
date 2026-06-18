import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  EmailWrapper,
  EmailHeader,
  EmailHero,
  EmailContent,
  EmailCTABlock,
  EmailDivider,
  EmailFooter,
} from './EmailBlock';
import { Typography } from '../Typography/Typography';

const meta: Meta = {
  title: 'EmailBlock',
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
};
export default meta;

export const AnnouncementEmail: StoryObj = {
  render: () => (
    <EmailWrapper>
      <EmailHeader dark />
      <EmailHero height={300} />
      <EmailDivider />
      <EmailContent heading="Fantastic Pavilion Returns to Cannes 2026">
        <Typography level="body">
          We're thrilled to announce the fourth edition of Fantastic Pavilion, the only
          dedicated genre film market space at the Marché du Film of the Festival de Cannes.
        </Typography>
        <Typography level="body" style={{ marginTop: '16px' }}>
          From May 13–22, 2026, join producers, sales agents, distributors, and buyers
          from 40+ countries at our home in the Riviera Hall.
        </Typography>
      </EmailContent>
      <EmailCTABlock label="REGISTER NOW" href="#" align="center" />
      <EmailFooter />
    </EmailWrapper>
  ),
};

export const InvitationEmail: StoryObj = {
  render: () => (
    <EmailWrapper>
      <EmailHeader dark />
      <EmailHero height={200} />
      <EmailDivider />
      <EmailContent heading="You're Invited — Genre Film Gala 2026">
        <Typography level="body">
          Join us for an exclusive evening celebrating the best in horror, thriller,
          sci-fi, and genre cinema. Cocktails, screenings, and networking with
          the world's top genre film community.
        </Typography>
        <Typography level="subheading" style={{ marginTop: '24px' }}>
          Friday, May 15 · 20:00 · Plage du Carlton
        </Typography>
      </EmailContent>
      <EmailCTABlock label="RSVP NOW" href="#" align="center" />
      <EmailFooter />
    </EmailWrapper>
  ),
};

export const HeaderOnly: StoryObj = {
  render: () => <EmailWrapper><EmailHeader dark /></EmailWrapper>,
};

export const FooterOnly: StoryObj = {
  render: () => <EmailWrapper><EmailFooter /></EmailWrapper>,
};
