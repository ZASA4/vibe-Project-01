import { MotionConfig } from 'framer-motion'

import { CertificatesSection } from '@/components/certificates-section'
import { ContactSection } from '@/components/contact-section'
import { FeaturedProjectsSection } from '@/components/featured-projects-section'
import { ProfileSection } from '@/components/profile-section'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { SkillsSection } from '@/components/skills-section'

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-svh flex-col">
        <SiteHeader />
        <main className="mx-auto w-full max-w-4xl flex-1 px-6">
          <ProfileSection />
          <SkillsSection />
          <FeaturedProjectsSection />
          <CertificatesSection />
          <ContactSection />
        </main>
        <SiteFooter />
      </div>
    </MotionConfig>
  )
}

export default App
