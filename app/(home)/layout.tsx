import { Footer } from '@/components/layout/footer/Footer';
import { Header } from '@/components/layout/header/Header';
import { PageTransition } from '@/components/layout/PageTransition/PageTransition';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <PageTransition>
      <Header />
      {children}
      <Footer />
    </PageTransition>
  );
}
