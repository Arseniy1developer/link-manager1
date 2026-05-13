"use client"

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, Crown, Lock } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { formatDate } from '@/lib/utils'
import { UpgradePrompt } from '@/components/upgrade-prompt'

interface LinkStats {
  id: string
  title: string
  clicks: number
  lastClick: string | null
}

interface AnalyticsData {
  totalClicks: number
  links: LinkStats[]
  clicksByDay: Array<{ date: string; clicks: number }>
  plan?: string
}

export default function AnalyticsPage() {
  const [data, setData] = useState<AnalyticsData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAnalytics()
  }, [])

  async function fetchAnalytics() {
    try {
      const [analyticsRes, profileRes] = await Promise.all([
        fetch('/api/analytics'),
        fetch('/api/user/profile'),
      ])

      if (analyticsRes.ok && profileRes.ok) {
        const analyticsData = await analyticsRes.json()
        const profileData = await profileRes.json()
        setData({ ...analyticsData, plan: profileData.plan })
      }
    } catch (error) {
      console.error('Failed to fetch analytics:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-muted-foreground">Loading analytics...</div>
      </div>
    )
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-muted-foreground">Failed to load analytics</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 h-16 flex items-center gap-4">
          <Link href="/dashboard">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          </Link>
          <h1 className="text-xl font-bold">Analytics</h1>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-6xl space-y-8">
        {data.plan === 'free' ? (
          <>
            {/* Locked Analytics for Free Users */}
            <Card className="relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-muted/50 to-muted/80 backdrop-blur-sm z-10 flex items-center justify-center">
                <div className="text-center space-y-4 p-8">
                  <Lock className="h-16 w-16 mx-auto text-muted-foreground" />
                  <h2 className="text-2xl font-bold">Analytics Locked</h2>
                  <p className="text-muted-foreground max-w-md">
                    Upgrade to Pro to unlock detailed analytics, charts, and insights about your links
                  </p>
                </div>
              </div>
              <CardHeader>
                <CardTitle>Overview</CardTitle>
                <CardDescription>Last 30 days</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold mb-2 blur-sm">{data.totalClicks}</div>
                <div className="text-sm text-muted-foreground blur-sm">Total clicks</div>
              </CardContent>
            </Card>

            <Card className="relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-muted/50 to-muted/80 backdrop-blur-sm z-10" />
              <CardHeader>
                <CardTitle>Clicks Over Time</CardTitle>
                <CardDescription>Daily clicks for the last 30 days</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] blur-sm">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={[{ date: '2024-01-01', clicks: 10 }]}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <Line type="monotone" dataKey="clicks" stroke="hsl(var(--primary))" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <UpgradePrompt
              feature="Advanced Analytics"
              description="Get detailed insights about your audience, track performance, and optimize your links"
            />
          </>
        ) : (
          <>
            {/* Full Analytics for Pro Users */}
            <Card>
              <CardHeader>
                <CardTitle>Overview</CardTitle>
                <CardDescription>Last 30 days</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold mb-2">{data.totalClicks}</div>
                <div className="text-sm text-muted-foreground">Total clicks</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Clicks Over Time</CardTitle>
                <CardDescription>Daily clicks for the last 30 days</CardDescription>
              </CardHeader>
              <CardContent>
                {data.clicksByDay.length > 0 ? (
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={data.clicksByDay}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis
                        dataKey="date"
                        tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      />
                      <YAxis />
                      <Tooltip
                        labelFormatter={(value) => formatDate(value)}
                        formatter={(value: number) => [value, 'Clicks']}
                      />
                      <Line type="monotone" dataKey="clicks" stroke="hsl(var(--primary))" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                    No click data yet
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Link Performance</CardTitle>
                <CardDescription>Clicks per link</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {data.links.length > 0 ? (
                    data.links.map((link) => (
                      <div key={link.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex-1 min-w-0">
                          <div className="font-medium truncate">{link.title}</div>
                          {link.lastClick && (
                            <div className="text-sm text-muted-foreground">
                              Last click: {formatDate(link.lastClick)}
                            </div>
                          )}
                        </div>
                        <div className="text-2xl font-bold">{link.clicks}</div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      No links yet
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  )
}
