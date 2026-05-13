"use client"

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Plus, GripVertical, ExternalLink, Trash2, Eye, BarChart3, Settings, LogOut, Palette, Crown } from 'lucide-react'
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core'
import { arrayMove, SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

interface Link {
  id: string
  title: string
  url: string
  icon: string
  isActive: boolean
  clicks: number
  color?: string
}

interface User {
  username: string
  name: string
  avatar?: string
  plan: string  // "free" or "pro"
}

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [links, setLinks] = useState<Link[]>([])
  const [loading, setLoading] = useState(true)
  const [showAddForm, setShowAddForm] = useState(false)

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  useEffect(() => {
    fetchData()
  }, [])

  async function fetchData() {
    try {
      const [userRes, linksRes] = await Promise.all([
        fetch('/api/user/profile'),
        fetch('/api/links'),
      ])

      if (!userRes.ok || !linksRes.ok) {
        router.push('/login')
        return
      }

      const userData = await userRes.json()
      const linksData = await linksRes.json()

      setUser(userData)
      setLinks(linksData)
    } catch (error) {
      console.error('Failed to fetch data:', error)
    } finally {
      setLoading(false)
    }
  }

  async function handleDragEnd(event: any) {
    const { active, over } = event

    if (active.id !== over.id) {
      setLinks((items) => {
        const oldIndex = items.findIndex((i) => i.id === active.id)
        const newIndex = items.findIndex((i) => i.id === over.id)
        const newOrder = arrayMove(items, oldIndex, newIndex)

        // Update server
        fetch('/api/links/reorder', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ linkIds: newOrder.map((l) => l.id) }),
        })

        return newOrder
      })
    }
  }

  async function handleAddLink(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const formData = new FormData(form)

    const res = await fetch('/api/links', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: formData.get('title'),
        url: formData.get('url'),
        icon: formData.get('icon') || 'link',
      }),
    })

    if (res.ok) {
      const newLink = await res.json()
      setLinks([...links, newLink])
      setShowAddForm(false)
      form.reset()
    }
  }

  async function handleToggleActive(id: string, isActive: boolean) {
    await fetch(`/api/links/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isActive }),
    })

    setLinks(links.map((l) => (l.id === id ? { ...l, isActive } : l)))
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this link?')) return

    await fetch(`/api/links/${id}`, { method: 'DELETE' })
    setLinks(links.filter((l) => l.id !== id))
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    )
  }

  const totalClicks = links.reduce((sum, link) => sum + link.clicks, 0)
  const isFree = user?.plan === 'free'
  const maxLinks = isFree ? 3 : 999
  const canAddMore = links.length < maxLinks

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold">
            Link Manager
          </Link>
          <nav className="flex items-center gap-2">
            <Link href={`/${user?.username}`} target="_blank">
              <Button variant="ghost" size="sm">
                <Eye className="h-4 w-4 mr-2" />
                Preview
              </Button>
            </Link>
            <Link href="/dashboard/profile-editor">
              <Button variant="ghost" size="sm">
                <Palette className="h-4 w-4 mr-2" />
                Customize
              </Button>
            </Link>
            <Link href="/dashboard/analytics">
              <Button variant="ghost" size="sm">
                <BarChart3 className="h-4 w-4 mr-2" />
                Analytics
              </Button>
            </Link>
            <Link href="/dashboard/settings">
              <Button variant="ghost" size="sm">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
            </Link>
            <Button variant="ghost" size="sm" onClick={() => router.push('/api/auth/signout')}>
              <LogOut className="h-4 w-4" />
            </Button>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Plan Badge */}
        {isFree && (
          <div className="mb-6 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 border-2 border-yellow-200 dark:border-yellow-800 rounded-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Crown className="h-6 w-6 text-yellow-600" />
                <div>
                  <h3 className="font-semibold text-lg">You're on the Free Plan</h3>
                  <p className="text-sm text-muted-foreground">
                    Limited to {maxLinks} links • No analytics • No customization
                  </p>
                </div>
              </div>
              <Link href="/pricing">
                <Button size="lg" className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600">
                  <Crown className="h-4 w-4 mr-2" />
                  Upgrade to Pro - $5/mo
                </Button>
              </Link>
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Total Links</CardDescription>
              <CardTitle className="text-3xl">
                {links.length}
                <span className="text-sm text-muted-foreground ml-2">/ {maxLinks}</span>
              </CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Total Clicks</CardDescription>
              <CardTitle className="text-3xl">{totalClicks}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Active Links</CardDescription>
              <CardTitle className="text-3xl">
                {links.filter((l) => l.isActive).length}
              </CardTitle>
            </CardHeader>
          </Card>
        </div>

        {/* Links */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Your Links</CardTitle>
                <CardDescription>
                  {isFree ? `Free plan: ${links.length}/${maxLinks} links used` : 'Drag to reorder, toggle to show/hide'}
                </CardDescription>
              </div>
              <Button
                onClick={() => setShowAddForm(!showAddForm)}
                disabled={!canAddMore}
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Link
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {!canAddMore && isFree && (
              <div className="p-6 bg-gradient-to-br from-primary/5 to-primary/10 border-2 border-primary/20 rounded-lg">
                <div className="flex items-start gap-4">
                  <Crown className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-2">Link Limit Reached</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      You've reached the maximum of {maxLinks} links on the Free plan.
                      Upgrade to Pro to add unlimited links and unlock premium features!
                    </p>
                    <Link href="/pricing">
                      <Button className="w-full sm:w-auto">
                        <Crown className="h-4 w-4 mr-2" />
                        Upgrade to Pro - Only $5/month
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {showAddForm && canAddMore && (
              <form onSubmit={handleAddLink} className="p-4 border rounded-lg space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input id="title" name="title" placeholder="My Website" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="url">URL</Label>
                  <Input id="url" name="url" type="url" placeholder="https://example.com" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="icon">Icon (optional)</Label>
                  <Input id="icon" name="icon" placeholder="website" />
                </div>
                <div className="flex gap-2">
                  <Button type="submit">Add Link</Button>
                  <Button type="button" variant="outline" onClick={() => setShowAddForm(false)}>
                    Cancel
                  </Button>
                </div>
              </form>
            )}

            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
              <SortableContext items={links.map((l) => l.id)} strategy={verticalListSortingStrategy}>
                {links.map((link) => (
                  <SortableLink
                    key={link.id}
                    link={link}
                    onToggle={handleToggleActive}
                    onDelete={handleDelete}
                  />
                ))}
              </SortableContext>
            </DndContext>

            {links.length === 0 && !showAddForm && (
              <div className="text-center py-12 text-muted-foreground">
                No links yet. Click "Add Link" to get started.
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function SortableLink({
  link,
  onToggle,
  onDelete,
}: {
  link: Link
  onToggle: (id: string, isActive: boolean) => void
  onDelete: (id: string) => void
}) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: link.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex items-center gap-3 p-4 border rounded-lg bg-card hover:bg-accent/50 transition-colors"
    >
      <button {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing">
        <GripVertical className="h-5 w-5 text-muted-foreground" />
      </button>

      <div className="flex-1 min-w-0">
        <div className="font-medium truncate">{link.title}</div>
        <div className="text-sm text-muted-foreground truncate">{link.url}</div>
      </div>

      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <span>{link.clicks} clicks</span>
      </div>

      <Switch checked={link.isActive} onCheckedChange={(checked) => onToggle(link.id, checked)} />

      <Button variant="ghost" size="sm" asChild>
        <a href={link.url} target="_blank" rel="noopener noreferrer">
          <ExternalLink className="h-4 w-4" />
        </a>
      </Button>

      <Button variant="ghost" size="sm" onClick={() => onDelete(link.id)}>
        <Trash2 className="h-4 w-4 text-destructive" />
      </Button>
    </div>
  )
}
