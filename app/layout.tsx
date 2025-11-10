export const metadata = {
  title: 'Ölradar / BeerRadar',
  description: 'Billigast öl nära dig',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sv">
      <body style={{margin:0}}>{children}</body>
    </html>
  );
}
