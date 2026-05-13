import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Get all user data
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      include: {
        links: {
          include: {
            clickEvents: true,
          },
        },
      },
    })

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    // Format data for export
    const exportData = {
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
        name: user.name,
        bio: user.bio,
        avatar: user.avatar,
        plan: user.plan,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
      theme: {
        theme: user.theme,
        accentColor: user.accentColor,
        buttonRadius: user.buttonRadius,
        fontFamily: user.fontFamily,
        backgroundType: user.backgroundType,
        backgroundValue: user.backgroundValue,
      },
      links: user.links.map(link => ({
        id: link.id,
        title: link.title,
        url: link.url,
        icon: link.icon,
        position: link.position,
        isActive: link.isActive,
        clicks: link.clicks,
        color: link.color,
        createdAt: link.createdAt,
        updatedAt: link.updatedAt,
        clickEvents: link.clickEvents.map(event => ({
          id: event.id,
          createdAt: event.createdAt,
          userAgent: event.userAgent,
          referer: event.referer,
          country: event.country,
        })),
      })),
      exportedAt: new Date().toISOString(),
    }

    // Return as downloadable JSON
    return new NextResponse(JSON.stringify(exportData, null, 2), {
      headers: {
        'Content-Type': 'application/json',
        'Content-Disposition': `attachment; filename="linkmanager-data-${user.username}-${Date.now()}.json"`,
      },
    })
  } catch (error) {
    console.error('Data export error:', error)
    return NextResponse.json(
      { error: 'Failed to export data' },
      { status: 500 }
    )
  }
}
