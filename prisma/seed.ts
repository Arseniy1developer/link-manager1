import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Create demo user
  const hashedPassword = await bcrypt.hash('demo123', 10)

  const demoUser = await prisma.user.upsert({
    where: { email: 'demo@linkmanager.app' },
    update: {},
    create: {
      email: 'demo@linkmanager.app',
      password: hashedPassword,
      username: 'demo',
      name: 'Demo User',
      bio: 'Welcome to my Link Manager page! Check out my links below.',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=demo',
      plan: 'pro',
      theme: 'light',
      accentColor: '#000000',
      buttonRadius: 'md',
      fontFamily: 'inter',
      backgroundType: 'solid',
      backgroundValue: '#ffffff',
    },
  })

  console.log('✅ Created demo user:', demoUser.username)

  // Create demo links
  const demoLinks = [
    {
      title: 'Website',
      url: 'https://example.com',
      icon: 'website',
      position: 0,
      isActive: true,
    },
    {
      title: 'Instagram',
      url: 'https://instagram.com/demo',
      icon: 'instagram',
      position: 1,
      isActive: true,
    },
    {
      title: 'YouTube',
      url: 'https://youtube.com/@demo',
      icon: 'youtube',
      position: 2,
      isActive: true,
    },
    {
      title: 'Twitter',
      url: 'https://twitter.com/demo',
      icon: 'twitter',
      position: 3,
      isActive: true,
    },
    {
      title: 'Email Me',
      url: 'mailto:demo@example.com',
      icon: 'email',
      position: 4,
      isActive: true,
    },
    {
      title: 'Portfolio',
      url: 'https://portfolio.example.com',
      icon: 'portfolio',
      position: 5,
      isActive: true,
    },
  ]

  for (const linkData of demoLinks) {
    await prisma.link.create({
      data: {
        ...linkData,
        userId: demoUser.id,
      },
    })
  }

  console.log('✅ Created demo links')

  // Create some demo click events
  const links = await prisma.link.findMany({
    where: { userId: demoUser.id },
  })

  for (const link of links) {
    const clickCount = Math.floor(Math.random() * 50) + 10

    for (let i = 0; i < clickCount; i++) {
      const daysAgo = Math.floor(Math.random() * 30)
      const createdAt = new Date()
      createdAt.setDate(createdAt.getDate() - daysAgo)

      await prisma.clickEvent.create({
        data: {
          linkId: link.id,
          ipHash: `hash-${Math.random().toString(36).substring(7)}`,
          userAgent: 'Mozilla/5.0 (Demo Browser)',
          createdAt,
        },
      })
    }

    await prisma.link.update({
      where: { id: link.id },
      data: { clicks: clickCount },
    })
  }

  console.log('✅ Created demo analytics data')

  console.log('\n🎉 Seeding completed!')
  console.log('\nDemo credentials:')
  console.log('Email: demo@linkmanager.app')
  console.log('Password: demo123')
  console.log('Public page: http://localhost:3000/demo')
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
