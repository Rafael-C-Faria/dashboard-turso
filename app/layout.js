export const metadata = {
  title: 'Dashboard Turso',
  description: 'Meu dashboard com Turso',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}