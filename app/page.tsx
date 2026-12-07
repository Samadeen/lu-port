import AboutMe from '@/src/modules/home/about-me';
import FAQ from '@/src/modules/home/faq';
import Hero from '@/src/modules/home/hero';
import KindWords from '@/src/modules/home/kind-words';
import SelectedWork from '@/src/modules/home/selected-work';

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <Hero />
      <SelectedWork />
      <AboutMe />
      <FAQ />
      <KindWords />
    </main>
  );
}
