import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { Journey } from '@/components/story/Journey';

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="top">
        <Journey />
      </main>
      <Footer />
    </>
  );
}
