import { AboutSection } from '../components/AboutSection'
import { ContactSection } from '../components/ContactSection'
import { HeroSection } from '../components/HeroSection'
import { InsightsPreview } from '../components/InsightsPreview'
import { ProjectsShowcase } from '../components/ProjectsShowcase'
import { TeamPreview } from '../components/TeamPreview'
import './HomeViewport.css'

export function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <TeamPreview />
      <ProjectsShowcase />
      <InsightsPreview />
      <ContactSection />
    </>
  )
}
