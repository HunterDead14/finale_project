import { HomeAbout } from '../components/home/HomeAbout';
import { HomeAtelier } from '../components/home/HomeAtelier';
import { HomeBrandMarquee } from '../components/home/HomeBrandMarquee';
import { HomeCollections } from '../components/home/HomeCollections';
import { HomeFeatures } from '../components/home/HomeFeatures';
import { HomeFinalCta } from '../components/home/HomeFinalCta';
import { HomeFooter } from '../components/home/HomeFooter';
import { HomeHero } from '../components/home/HomeHero';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function HomePage() {
  useDocumentTitle('Музичні інструменти та студійне обладнання');

  return (
    <div className="home is-ready">
      <HomeHero />
      <HomeBrandMarquee />
      <HomeAbout />
      <HomeFeatures />
      <HomeCollections />
      <HomeAtelier />
      <HomeFinalCta />
      <HomeFooter />
    </div>
  );
}
