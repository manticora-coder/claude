import { EmailDivider } from 'manticora-ds';

// Shows the red horizontal rule in an email-like context
export function InEmail() {
  return (
    <div style={{ backgroundColor: '#ffffff', padding: '24px 32px', fontFamily: 'Arial, sans-serif', maxWidth: '600px' }}>
      <p style={{ margin: '0 0 16px', fontSize: '14px', color: '#2D2D2D' }}>
        Mantícora Media · Ciudad de México
      </p>
      <EmailDivider />
      <p style={{ margin: '16px 0 0', fontSize: '12px', color: '#A7A9AC' }}>
        International Film Market 2026
      </p>
    </div>
  );
}

export function Standalone() {
  return (
    <div style={{ backgroundColor: '#ffffff', padding: '32px', width: '560px' }}>
      <EmailDivider />
    </div>
  );
}
