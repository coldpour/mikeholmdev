import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CaseStudy } from '@/components/CaseStudy'
import { ConnectFourBoard } from '@/components/ConnectFourBoard'
import { IdentityUploadDemo } from '@/components/IdentityUploadDemo'
import { MapAfter } from '@/components/MapAfter'
import { PRReviewGuide } from '@/components/PRReviewGuide'
import { SiteShell } from '@/components/SiteShell'
import { withBasePath } from '@/app/paths'
import { projectBySlug, projects } from '@/content/projects'

type ProjectPageProps = {
  params: Promise<{
    slug: string
  }>
}

export function generateStaticParams() {
  return projects
    .filter(project => !['homebot-design-system', 'reporting-filters', 'mobile-shopping-filters', 'podcast-story-mode'].includes(project.slug))
    .map(project => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = projectBySlug.get(slug)

  if (!project) {
    return {}
  }

  return {
    title: `${project.title} | Mike Holm`,
    description: project.summary
  }
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = projectBySlug.get(slug)

  if (!project) {
    notFound()
  }

  return (
    <SiteShell>
      <Stack spacing={{ xs: 5, md: 7 }}>
        <Box>
          <Button href={withBasePath('/')} sx={{ mb: 3 }}>
            Back to projects
          </Button>
          {project.slug === 'mikeholmmusic' ? (
            <Box
              component="iframe"
              src="https://mikeholmmusic.com"
              title="Mike Holm Music website"
              sx={{
                display: 'block',
                width: '100%',
                height: { xs: '70vh', md: '80vh' },
                minHeight: { xs: 480, md: 640 },
                mb: { xs: 4, md: 5 },
                border: 1,
                borderColor: 'divider',
                borderRadius: 2,
                backgroundColor: 'background.paper'
              }}
            />
          ) : null}
          {project.page === 'pr-review-guide' ? (
            <PRReviewGuide />
          ) : (
            <CaseStudy project={project}>
              {project.visual === 'map-after' ? <MapAfter /> : null}
            </CaseStudy>
          )}
        </Box>
        {project.visual === 'triangles' ? (
          <Box
            aria-label="Generated triangle SVG animation preview"
            sx={{
              overflow: 'hidden',
              minHeight: { xs: 220, md: 360 },
              borderRadius: 2,
              border: 1,
              borderColor: 'divider',
              backgroundColor: 'primary.dark',
              backgroundImage: `url(${withBasePath('/images/triangles.svg')})`,
              backgroundPosition: 'center',
              backgroundSize: 'cover',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.18)'
            }}
          />
        ) : null}
        {project.visual === 'connect-four-board' ? <ConnectFourBoard /> : null}
        {project.visual === 'identity-upload' ? <IdentityUploadDemo /> : null}
        {project.links?.length ? (
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            {project.links.map(link => (
              <Link href={link.href} key={link.href}>
                {link.label}
              </Link>
            ))}
          </Stack>
        ) : null}
      </Stack>
    </SiteShell>
  )
}
