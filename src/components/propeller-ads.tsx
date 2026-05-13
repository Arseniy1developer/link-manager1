"use client"

import { useEffect } from 'react'

interface PropellerAdProps {
  zoneId: string
  className?: string
  style?: React.CSSProperties
}

export function PropellerAd({ zoneId, className, style }: PropellerAdProps) {
  useEffect(() => {
    // Загружаем Propeller Ads скрипт динамически
    const script = document.createElement('script')
    script.async = true
    script.setAttribute('data-cfasync', 'false')
    script.src = `//www.profitabledisplaynetwork.com/${zoneId}/invoke.js`

    const container = document.getElementById(`propeller-${zoneId}`)
    if (container) {
      container.appendChild(script)
    }

    return () => {
      // Cleanup при размонтировании
      if (container && script.parentNode) {
        container.removeChild(script)
      }
    }
  }, [zoneId])

  return (
    <div
      id={`propeller-${zoneId}`}
      className={className}
      style={style}
    />
  )
}

// Компонент для незаметной рекламы в футере
export function FooterAd() {
  const zoneId = process.env.NEXT_PUBLIC_PROPELLER_ZONE_ID_1 || ''

  if (!zoneId) return null

  return (
    <div className="w-full max-w-4xl mx-auto py-4">
      <PropellerAd
        zoneId={zoneId}
        className="opacity-80 hover:opacity-100 transition-opacity"
        style={{ minHeight: '90px' }}
      />
    </div>
  )
}

// Компонент для рекламы в сайдбаре
export function SidebarAd() {
  const zoneId = process.env.NEXT_PUBLIC_PROPELLER_ZONE_ID_2 || ''

  if (!zoneId) return null

  return (
    <div className="w-full">
      <PropellerAd
        zoneId={zoneId}
        className="opacity-70 hover:opacity-100 transition-opacity"
        style={{ minHeight: '250px', maxWidth: '300px' }}
      />
    </div>
  )
}

// Компонент для рекламы между контентом
export function InFeedAd() {
  const zoneId = process.env.NEXT_PUBLIC_PROPELLER_ZONE_ID_3 || ''

  if (!zoneId) return null

  return (
    <div className="w-full my-8">
      <PropellerAd
        zoneId={zoneId}
        className="opacity-75 hover:opacity-100 transition-opacity"
        style={{ minHeight: '100px' }}
      />
    </div>
  )
}
