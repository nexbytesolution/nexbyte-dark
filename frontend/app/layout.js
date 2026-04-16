import './globals.css';

export const metadata = {
  title: 'NexByte AI Talent Pipeline',
  description: 'Build Industry-Ready AI Talent. Not Just Skills.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
