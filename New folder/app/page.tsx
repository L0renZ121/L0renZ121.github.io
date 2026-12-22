import { Portfolio } from '@/components/portfolio'
import { cms } from '@/lib/cms'

export default async function HomePage() {
  const [profiles, projects, experience, certifications] = await Promise.all([
    cms.getEntries('profile'),
    cms.getEntries('projects'),
    cms.getEntries('experience'),
    cms.getEntries('certifications'),
  ])

  const profile = profiles[0]
  if (!profile) throw new Error('Add a profile entry in .v0-cms/profile to render the portfolio.')

  return (
    <Portfolio
      profile={profile.data}
      projects={projects.filter((entry) => entry.data.featured).sort((a, b) => a.data.order - b.data.order).map((entry) => entry.data)}
      experience={experience.sort((a, b) => a.data.order - b.data.order).map((entry) => entry.data)}
      certifications={certifications.sort((a, b) => a.data.order - b.data.order).map((entry) => entry.data)}
    />
  )
}
