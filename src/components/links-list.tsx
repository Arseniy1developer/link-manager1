"use client"

import { ExternalLink } from 'lucide-react'
import * as Icons from 'lucide-react'
import { PLATFORM_ICONS } from '@/lib/constants'
import { getContrastColor } from '@/lib/color-utils'

interface Link {
  id: string
  title: string
  url: string
  icon: string
  color?: string | null
}

interface LinksListProps {
  links: Link[]
  radiusClass: string
  accentColor: string
  theme: string
}

export function LinksList({ links, radiusClass, accentColor, theme }: LinksListProps) {
  async function handleClick(linkId: string) {
    try {
      await fetch('/api/analytics/click', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ linkId }),
      })
    } catch (error) {
      console.error('Failed to track click:', error)
    }
  }

  if (links.length === 0) {
    return (
      <div className="text-center py-12" style={{ color: theme === 'dark' ? '#888' : '#999' }}>
        No links yet
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {links.map((link) => {
        const IconComponent = (Icons as any)[PLATFORM_ICONS[link.icon as keyof typeof PLATFORM_ICONS] || 'Link']
        const buttonColor = link.color || accentColor
        const textColor = getContrastColor(buttonColor)

        return (
          <a
            key={link.id}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => handleClick(link.id)}
            className={`block w-full p-4 ${radiusClass} border-2 transition-all hover:scale-105 hover:shadow-lg`}
            style={{
              backgroundColor: buttonColor,
              borderColor: theme === 'dark' ? '#444' : '#e0e0e0',
              color: textColor,
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {IconComponent && <IconComponent className="h-5 w-5" />}
                <span className="font-medium">{link.title}</span>
              </div>
              <ExternalLink className="h-4 w-4 opacity-50" />
            </div>
          </a>
        )
      })}
    </div>
  )
}
