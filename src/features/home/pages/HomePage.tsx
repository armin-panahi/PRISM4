import { Deferred } from '@/shared/components/ui/Deferred';
import { articlesBase } from '@/shared/data/articles';
import { projectsBase } from '@/shared/data/projects';
import { AboutSection } from '../components/AboutSection';
import { ContactSection } from '../components/ContactSection';
import { HeroSection } from '../components/HeroSection';
import { InsightsPreview } from '../components/InsightsPreview';
import { ProjectsShowcase } from '../components/ProjectsShowcase';
import { TeamPreview } from '../components/TeamPreview';

const PROJECTS_MIN_H =
  projectsBase.length === 0
    ? 'min-h-[24rem]'
    : 'min-h-[78rem] md:min-h-[72rem] lg:min-h-[66rem]';

const INSIGHTS_MIN_H =
  articlesBase.length === 0
    ? 'min-h-[24rem]'
    : 'min-h-[74rem] sm:min-h-[68rem] lg:min-h-[62rem]';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <Deferred id="about" className="min-h-[62rem] sm:min-h-[54rem] lg:min-h-[44rem]">
        <AboutSection />
      </Deferred>
      <Deferred id="team" className="min-h-[44rem] sm:min-h-[72rem] lg:min-h-[48rem]">
        <TeamPreview />
      </Deferred>
      <Deferred id="projects" className={PROJECTS_MIN_H}>
        <ProjectsShowcase />
      </Deferred>
      <Deferred id="insights" className={INSIGHTS_MIN_H}>
        <InsightsPreview />
      </Deferred>
      <Deferred id="contact" className="min-h-[64rem] md:min-h-[68rem] lg:min-h-[54rem]">
        <ContactSection />
      </Deferred>
    </>
  );
}
