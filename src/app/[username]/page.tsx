import { notFound } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { LinksList } from '@/components/links-list'
import { FooterAd } from '@/components/propeller-ads'

interface PageProps {
  params: Promise<{
    username: string
  }>
}

async function trackClick(linkId: string) {
  'use server'

  try {
    await prisma.clickEvent.create({
      data: {
        linkId,
        ipHash: 'server-side',
        userAgent: 'server',
      },
    })

    await prisma.link.update({
      where: { id: linkId },
      data: { clicks: { increment: 1 } },
    })
  } catch (error) {
    console.error('Failed to track click:', error)
  }
}

export async function generateMetadata({ params }: PageProps) {
  const { username } = await params
  const user = await prisma.user.findUnique({
    where: { username },
    select: { name: true, bio: true, avatar: true, username: true },
  })

  if (!user) {
    return {
      title: 'User Not Found',
    }
  }

  return {
    title: `${user.name} | Link Manager`,
    description: user.bio || `Check out ${user.name}'s links`,
    openGraph: {
      title: user.name,
      description: user.bio || `Check out ${user.name}'s links`,
      images: user.avatar ? [user.avatar] : [],
    },
  }
}

export default async function PublicProfilePage({ params }: PageProps) {
  const { username } = await params
  const user = await prisma.user.findUnique({
    where: { username },
    include: {
      links: {
        where: { isActive: true },
        orderBy: { position: 'asc' },
      },
    },
  })

  if (!user) {
    notFound()
  }

  const fontClass = user.fontFamily === 'mono' ? 'font-mono' : user.fontFamily === 'serif' ? 'font-serif' : 'font-sans'
  const radiusClass =
    user.buttonRadius === 'sm' ? 'rounded-sm' :
    user.buttonRadius === 'lg' ? 'rounded-lg' :
    user.buttonRadius === 'full' ? 'rounded-full' :
    'rounded-md'

  return (
    <div
      className={`min-h-screen ${user.theme === 'dark' ? 'dark' : ''} ${fontClass}`}
      style={{ backgroundColor: user.backgroundValue }}
    >
      <div className="container mx-auto px-4 py-12 max-w-2xl">
        <div className="flex flex-col items-center text-center space-y-6 mb-12">
          {/* Avatar */}
          <Avatar className="h-24 w-24">
            <AvatarImage src={user.avatar || undefined} alt={user.name || ''} />
            <AvatarFallback className="text-2xl">
              {user.name?.charAt(0).toUpperCase() || 'U'}
            </AvatarFallback>
          </Avatar>

          {/* Name & Bio */}
          <div className="space-y-2">
            <h1 className="text-3xl font-bold" style={{ color: user.theme === 'dark' ? '#fff' : '#000' }}>
              {user.name}
            </h1>
            {user.bio && (
              <p className="text-lg" style={{ color: user.theme === 'dark' ? '#a0a0a0' : '#666' }}>
                {user.bio}
              </p>
            )}
          </div>
        </div>

        {/* Links */}
        <LinksList
          links={user.links}
          radiusClass={radiusClass}
          accentColor={user.accentColor}
          theme={user.theme}
        />

        {/* Ad - незаметная реклама */}
        <div className="mt-12 mb-8">
          <FooterAd />
        </div>

        {/* Footer */}
        <div className="mt-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50 border border-border">
            <span className="text-xs font-medium" style={{ color: user.theme === 'dark' ? '#888' : '#666' }}>
              Powered by
            </span>
            <a
              href="/"
              className="text-xs font-bold hover:underline"
              style={{ color: user.theme === 'dark' ? '#fff' : '#000' }}
            >
              Link Manager
            </a>
          </div>
          <div>
            <a
              href="/"
              className="text-sm hover:underline"
              style={{ color: user.theme === 'dark' ? '#888' : '#999' }}
            >
              Create your own Link Manager
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
