import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const themeSchema = z.object({
  theme: z.enum(['light', 'dark']).optional(),
  accentColor: z.string().optional(),
  buttonRadius: z.enum(['sm', 'md', 'lg', 'full']).optional(),
  fontFamily: z.enum(['inter', 'mono', 'serif']).optional(),
  backgroundType: z.enum(['solid', 'gradient']).optional(),
  backgroundValue: z.string().optional(),
})

export async function PATCH(request: Request) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const validatedData = themeSchema.parse(body)

    const user = await prisma.user.update({
      where: { id: session.user.id },
      data: validatedData,
    })

    return NextResponse.json(user)
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors }, { status: 400 })
    }
    return NextResponse.json({ error: 'Failed to update theme' }, { status: 500 })
  }
}
