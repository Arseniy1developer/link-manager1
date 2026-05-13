import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { analyticsRateLimit, getClientIP, checkRateLimit } from '@/lib/rate-limit'

export async function GET(request: Request) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Rate limiting
    const ip = getClientIP(request)
    const rateLimitResult = await checkRateLimit(analyticsRateLimit, `${session.user.id}:${ip}`)

    if (!rateLimitResult.success) {
      return NextResponse.json(
        { error: 'Too many requests. Please slow down.' },
        { status: 429 }
      )
    }

    // Get user's links with click counts
    const links = await prisma.link.findMany({
      where: { userId: session.user.id },
      select: {
        id: true,
        title: true,
        clicks: true,
        clickEvents: {
          select: {
            createdAt: true,
          },
          orderBy: {
            createdAt: 'desc',
          },
          take: 1,
        },
      },
      orderBy: { clicks: 'desc' },
    })

    // Get clicks by day for last 30 days
    const thirtyDaysAgo = new Date()
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

    const clicksByDay = await prisma.$queryRaw<Array<{ date: string; clicks: number }>>`
      SELECT
        DATE(ce."createdAt") as date,
        COUNT(*)::int as clicks
      FROM "ClickEvent" ce
      INNER JOIN "Link" l ON ce."linkId" = l.id
      WHERE l."userId" = ${session.user.id}
        AND ce."createdAt" >= ${thirtyDaysAgo}
      GROUP BY DATE(ce."createdAt")
      ORDER BY date ASC
    `

    // Total clicks
    const totalClicks = links.reduce((sum, link) => sum + link.clicks, 0)

    return NextResponse.json({
      totalClicks,
      links: links.map(link => ({
        id: link.id,
        title: link.title,
        clicks: link.clicks,
        lastClick: link.clickEvents[0]?.createdAt || null,
      })),
      clicksByDay,
    })
  } catch (error) {
    console.error('Analytics error:', error)
    return NextResponse.json({ error: 'Failed to fetch analytics' }, { status: 500 })
  }
}
