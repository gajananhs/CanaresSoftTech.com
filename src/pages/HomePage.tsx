import { HomeHero } from '../components/sections/home/HomeHero';
import { HomeChallenges } from '../components/sections/home/HomeChallenges';
import { HomeIntro } from '../components/sections/home/HomeIntro';
import { HomeLifecycle } from '../components/sections/home/HomeLifecycle';
import { HomeModules } from '../components/sections/home/HomeModules';
import { HomeAutomation } from '../components/sections/home/HomeAutomation';
import { HomeVisibility } from '../components/sections/home/HomeVisibility';
import { HomeShowcase } from '../components/sections/home/HomeShowcase';
import { HomeEcosystem } from '../components/sections/home/HomeEcosystem';
import { HomeSecurity } from '../components/sections/home/HomeSecurity';
import { HomeMobile } from '../components/sections/home/HomeMobile';
import { HomeOutcomes } from '../components/sections/home/HomeOutcomes';
import { CtaBand } from '../components/layout/CtaBand';

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeChallenges />
      <HomeIntro />
      <HomeLifecycle />
      <HomeModules />
      <HomeAutomation />
      <HomeVisibility />
      <HomeShowcase />
      <HomeEcosystem />
      <HomeSecurity />
      <HomeMobile />
      <HomeOutcomes />
      <CtaBand />
    </>
  );
}
