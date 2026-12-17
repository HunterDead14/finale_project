import { useCallback, useState } from 'react';
import { createPortal } from 'react-dom';
import { HomeAbout } from '../components/home/HomeAbout';
import { HomeAtelier } from '../components/home/HomeAtelier';
import { HomeBrandMarquee } from '../components/home/HomeBrandMarquee';
import { HomeCollections } from '../components/home/HomeCollections';
import { HomeFeatures } from '../components/home/HomeFeatures';
import { HomeFinalCta } from '../components/home/HomeFinalCta';
import { HomeFooter } from '../components/home/HomeFooter';
import { HomeHero } from '../components/home/HomeHero';
import { IntroCurtain } from '../components/home/IntroCurtain';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { prefersReducedMotion } from '../utils/motion';

const noop = () => {};

export default function HomePage({ shouldPlayIntro = false, onIntroSeen = noop }) {
  useDocumentTitle('Музичні інструменти та студійне обладнання');
  const [introActive, setIntroActive] = useState(
    () => Boolean(shouldPlayIntro) && !prefersReducedMotion(),
  );

  const handleIntroDone = useCallback(() => {
    setIntroActive(false);
    onIntroSeen();
  }, [onIntroSeen]);

  return (
    <div className={`home${introActive ? '' : ' is-ready'}`} inert={introActive}>
      <HomeHero />
      <HomeBrandMarquee />
      <HomeAbout />
      <HomeFeatures ready={!introActive} />
      <HomeCollections />
      <HomeAtelier />
      <HomeFinalCta />
      <HomeFooter />

      {introActive && createPortal(<IntroCurtain onDone={handleIntroDone} />, document.body)}
    </div>
  );
}
