import { SpeedInsights } from '@vercel/speed-insights/next';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'OMNI IMMO PRO - Plateforme de luxe et professionnels immobiliers',
  description: 'DÃÂ©couvrez notre sÃÂ©lection de produits de luxe et trouvez les meilleurs professionnels de l\'immobilier',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body style={{ margin: 0, padding: 0 }}>
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
