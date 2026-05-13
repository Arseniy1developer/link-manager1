import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'
import { apiRateLimit, getClientIP, checkRateLimit } from '@/lib/rate-limit'

const linkSchema = z.object({
  title: z.string().min(1).max(100),
  url: z.string().url(),
  icon: z.string().default('link'),
  color: z.string().optional(),
  isActive: z.boolean().default(true),
})

export async function GET() {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const links = await prisma.link.findMany({
      where: { userId: session.user.id },
      orderBy: { position: 'asc' },
    })

    return NextResponse.json(links)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch links' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Rate limiting
    const ip = getClientIP(request)
    const rateLimitResult = await checkRateLimit(apiRateLimit, `${session.user.id}:${ip}`)

    if (!rateLimitResult.success) {
      return NextResponse.json(
        { error: 'Too many requests. Please slow down.' },
        { status: 429 }
      )
    }

    const body = await request.json()
    const validatedData = linkSchema.parse(body)

    // Get user
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
    })

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    // No limits - unlimited links for everyone!

    // Get next position
    const maxPosition = await prisma.link.findFirst({
      where: { userId: session.user.id },
      orderBy: { position: 'desc' },
      select: { position: true },
    })

    const link = await prisma.link.create({
      data: {
        ...validatedData,
        userId: session.user.id,
        position: (maxPosition?.position ?? -1) + 1,
      },
    })

    return NextResponse.json(link, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors }, { status: 400 })
    }
    return NextResponse.json({ error: 'Failed to create link' }, { status: 500 })
  }
}
