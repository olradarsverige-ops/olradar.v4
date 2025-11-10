import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Ölradar',
  description: 'Hitta bästa ölpriset nära dig',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="sv">
      <body style={{ margin: 0 }}>
        {children}
      </body>
    </html>
  );
}
