"use client"

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, Eye, Save, Crown, Lock } from 'lucide-react'
import { FONT_FAMILIES, BUTTON_RADIUS, BACKGROUND_TYPES } from '@/lib/constants'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { getContrastColor } from '@/lib/color-utils'

interface UserProfile {
  username: string
  name: string
  bio: string
  avatar: string
  theme: string
  accentColor: string
  buttonRadius: string
  fontFamily: string
  backgroundType: string
  backgroundValue: string
  plan: string
}

export default function ProfileEditorPage() {
  const router = useRouter()
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [previewMode, setPreviewMode] = useState(false)

  useEffect(() => {
    fetchProfile()
  }, [])

  async function fetchProfile() {
    try {
      const res = await fetch('/api/user/profile')
      if (res.ok) {
        const data = await res.json()
        setProfile(data)
      }
    } catch (error) {
      console.error('Failed to fetch profile:', error)
    } finally {
      setLoading(false)
    }
  }

  const isFree = profile?.plan === 'free'

  async function handleSave() {
    if (!profile) return
    setSaving(true)

    try {
      // Save profile
      await fetch('/api/user/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: profile.name,
          bio: profile.bio,
          avatar: profile.avatar,
        }),
      })

      // Save theme
      await fetch('/api/user/theme', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          theme: profile.theme,
          accentColor: profile.accentColor,
          buttonRadius: profile.buttonRadius,
          fontFamily: profile.fontFamily,
          backgroundType: profile.backgroundType,
          backgroundValue: profile.backgroundValue,
        }),
      })

      alert('Profile saved successfully!')
    } catch (error) {
      alert('Failed to save profile')
    } finally {
      setSaving(false)
    }
  }

  function updateProfile(updates: Partial<UserProfile>) {
    if (!profile) return
    setProfile({ ...profile, ...updates })
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    )
  }

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-muted-foreground">Failed to load profile</div>
      </div>
    )
  }

  const fontClass = profile.fontFamily === 'mono' ? 'font-mono' : profile.fontFamily === 'serif' ? 'font-serif' : 'font-sans'
  const radiusClass =
    profile.buttonRadius === 'sm' ? 'rounded-sm' :
    profile.buttonRadius === 'lg' ? 'rounded-lg' :
    profile.buttonRadius === 'full' ? 'rounded-full' :
    'rounded-md'

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
            </Link>
            <h1 className="text-xl font-bold">Profile Editor</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPreviewMode(!previewMode)}
            >
              <Eye className="h-4 w-4 mr-2" />
              {previewMode ? 'Edit' : 'Preview'}
            </Button>
            <Link href={`/${profile.username}`} target="_blank">
              <Button variant="outline" size="sm">
                View Live
              </Button>
            </Link>
            <Button onClick={handleSave} disabled={saving}>
              <Save className="h-4 w-4 mr-2" />
              {saving ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Editor Panel */}
          {!previewMode && (
            <div className="space-y-6">
              {/* Profile Info */}
              <Card>
                <CardHeader>
                  <CardTitle>Profile Information</CardTitle>
                  <CardDescription>Update your public profile details</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Display Name</Label>
                    <Input
                      id="name"
                      value={profile.name}
                      onChange={(e) => updateProfile({ name: e.target.value })}
                      placeholder="Your Name"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="bio">Bio</Label>
                    <Textarea
                      id="bio"
                      value={profile.bio || ''}
                      onChange={(e) => updateProfile({ bio: e.target.value })}
                      placeholder="Tell people about yourself"
                      maxLength={500}
                      rows={3}
                    />
                    <p className="text-xs text-muted-foreground">
                      {profile.bio?.length || 0}/500 characters
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="avatar">Avatar URL</Label>
                    <Input
                      id="avatar"
                      type="url"
                      value={profile.avatar || ''}
                      onChange={(e) => updateProfile({ avatar: e.target.value })}
                      placeholder="https://example.com/avatar.jpg"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Theme Settings */}
              <Card className={isFree ? 'relative overflow-hidden' : ''}>
                {isFree && (
                  <div className="absolute inset-0 bg-muted/80 backdrop-blur-sm z-10 flex items-center justify-center">
                    <div className="text-center p-6">
                      <Lock className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                      <h3 className="font-semibold text-lg mb-2">Theme Locked</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Upgrade to Pro to customize themes
                      </p>
                      <Link href="/pricing">
                        <Button>
                          <Crown className="h-4 w-4 mr-2" />
                          Upgrade Now
                        </Button>
                      </Link>
                    </div>
                  </div>
                )}
                <CardHeader>
                  <CardTitle>Theme & Appearance</CardTitle>
                  <CardDescription>Customize how your page looks</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Color Mode</Label>
                    <div className="flex gap-2">
                      <Button
                        variant={profile.theme === 'light' ? 'default' : 'outline'}
                        className="flex-1"
                        onClick={() => updateProfile({ theme: 'light' })}
                        disabled={isFree}
                      >
                        ☀️ Light
                      </Button>
                      <Button
                        variant={profile.theme === 'dark' ? 'default' : 'outline'}
                        className="flex-1"
                        onClick={() => updateProfile({ theme: 'dark' })}
                        disabled={isFree}
                      >
                        🌙 Dark
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="accentColor">Accent Color</Label>
                    <div className="flex gap-2">
                      <Input
                        id="accentColor"
                        type="color"
                        value={profile.accentColor}
                        onChange={(e) => updateProfile({ accentColor: e.target.value })}
                        className="w-20 h-10"
                        disabled={isFree}
                      />
                      <Input
                        type="text"
                        value={profile.accentColor}
                        onChange={(e) => updateProfile({ accentColor: e.target.value })}
                        className="flex-1"
                        disabled={isFree}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="backgroundColor">Background Color</Label>
                    <div className="flex gap-2">
                      <Input
                        id="backgroundColor"
                        type="color"
                        value={profile.backgroundValue}
                        onChange={(e) => updateProfile({ backgroundValue: e.target.value })}
                        className="w-20 h-10"
                        disabled={isFree}
                      />
                      <Input
                        type="text"
                        value={profile.backgroundValue}
                        onChange={(e) => updateProfile({ backgroundValue: e.target.value })}
                        className="flex-1"
                        disabled={isFree}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Button Style</Label>
                    <div className="grid grid-cols-2 gap-2">
                      {BUTTON_RADIUS.map((option) => (
                        <Button
                          key={option.value}
                          variant={profile.buttonRadius === option.value ? 'default' : 'outline'}
                          onClick={() => updateProfile({ buttonRadius: option.value })}
                          className={option.class}
                          disabled={isFree}
                        >
                          {option.label}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Font Family</Label>
                    <div className="grid grid-cols-3 gap-2">
                      {FONT_FAMILIES.map((font) => (
                        <Button
                          key={font.value}
                          variant={profile.fontFamily === font.value ? 'default' : 'outline'}
                          onClick={() => updateProfile({ fontFamily: font.value })}
                          className={font.class}
                          disabled={isFree}
                        >
                          {font.label}
                        </Button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Live Preview */}
          <div className={previewMode ? 'lg:col-span-2' : ''}>
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle>Live Preview</CardTitle>
                <CardDescription>See how your page will look</CardDescription>
              </CardHeader>
              <CardContent>
                <div
                  className={`rounded-lg border-2 overflow-hidden ${profile.theme === 'dark' ? 'dark' : ''} ${fontClass}`}
                  style={{ backgroundColor: profile.backgroundValue, minHeight: '500px' }}
                >
                  <div className="p-8 space-y-8">
                    {/* Avatar & Info */}
                    <div className="flex flex-col items-center text-center space-y-4">
                      <Avatar className="h-24 w-24">
                        <AvatarImage src={profile.avatar || undefined} alt={profile.name} />
                        <AvatarFallback className="text-2xl">
                          {profile.name?.charAt(0).toUpperCase() || 'U'}
                        </AvatarFallback>
                      </Avatar>

                      <div className="space-y-2">
                        <h1
                          className="text-3xl font-bold"
                          style={{ color: profile.theme === 'dark' ? '#fff' : '#000' }}
                        >
                          {profile.name}
                        </h1>
                        {profile.bio && (
                          <p
                            className="text-lg"
                            style={{ color: profile.theme === 'dark' ? '#a0a0a0' : '#666' }}
                          >
                            {profile.bio}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Sample Links */}
                    <div className="space-y-3">
                      {['Website', 'Instagram', 'YouTube'].map((title, i) => {
                        const textColor = getContrastColor(profile.accentColor)
                        return (
                          <div
                            key={i}
                            className={`p-4 ${radiusClass} border-2 transition-all`}
                            style={{
                              backgroundColor: profile.accentColor,
                              borderColor: profile.theme === 'dark' ? '#444' : '#e0e0e0',
                              color: textColor,
                            }}
                          >
                            <div className="flex items-center justify-center">
                              <span className="font-medium">{title}</span>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
