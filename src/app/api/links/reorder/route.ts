import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const reorderSchema = z.object({
  linkIds: z.array(z.string()),
})

export async function POST(request: Request) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { linkIds } = reorderSchema.parse(body)

    // Verify all links belong to user
    const links = await prisma.link.findMany({
      where: {
        id: { in: linkIds },
        userId: session.user.id,
      },
    })

    if (links.length !== linkIds.length) {
      return NextResponse.json({ error: 'Invalid link IDs' }, { status: 400 })
    }

    // Update positions
    await Promise.all(
      linkIds.map((id, index) =>
        prisma.link.update({
          where: { id },
          data: { position: index },
        })
      )
    )

    return NextResponse.json({ success: true })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors }, { status: 400 })
    }
    return NextResponse.json({ error: 'Failed to reorder links' }, { status: 500 })
  }
}
