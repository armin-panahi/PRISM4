import { AboutSection } from '../components/AboutSection'
import { ContactSection } from '../components/ContactSection'
import { HeroSection } from '../components/HeroSection'
import { InsightsPreview } from '../components/InsightsPreview'
import { ProjectsShowcase } from '../components/ProjectsShowcase'
import { TeamPreview } from '../components/TeamPreview'
import styles from './Home.module.css'

export function HomePage() {
  return (
    <div className={styles.homeRoot}>
      <HeroSection />
      <AboutSection />
      <TeamPreview />
      <ProjectsShowcase />
      <InsightsPreview />
      <ContactSection />
      <div aria-hidden="true" className={`${styles.closingHorizon} flex items-end justify-center pb-3`}>
        <span className={`${styles.spectralHairline} w-[76%] opacity-65`} />
      </div>
    </div>
  )
}
