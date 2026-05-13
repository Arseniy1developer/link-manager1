import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { hashIP } from '@/lib/utils'

export async function POST(request: Request) {
  try {
    const { linkId } = await request.json()

    if (!linkId) {
      return NextResponse.json({ error: 'Link ID required' }, { status: 400 })
    }

    // Get IP and user agent
    const forwarded = request.headers.get('x-forwarded-for')
    const ip = forwarded ? forwarded.split(',')[0] : 'unknown'
    const userAgent = request.headers.get('user-agent') || 'unknown'
    const referer = request.headers.get('referer') || null

    // Create click event
    await prisma.clickEvent.create({
      data: {
        linkId,
        ipHash: hashIP(ip),
        userAgent,
        referer,
      },
    })

    // Increment link clicks
    await prisma.link.update({
      where: { id: linkId },
      data: { clicks: { increment: 1 } },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Click tracking error:', error)
    return NextResponse.json({ error: 'Failed to track click' }, { status: 500 })
  }
}
