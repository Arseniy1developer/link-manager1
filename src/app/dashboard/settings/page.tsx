"use client"

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ArrowLeft, Palette, Download, Trash2, AlertTriangle } from 'lucide-react'
import { FONT_FAMILIES, BUTTON_RADIUS } from '@/lib/constants'

interface UserSettings {
  name: string
  bio: string
  avatar: string
  theme: string
  accentColor: string
  buttonRadius: string
  fontFamily: string
  backgroundType: string
  backgroundValue: string
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<UserSettings | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [deletePassword, setDeletePassword] = useState('')
  const [deleteConfirmation, setDeleteConfirmation] = useState('')

  useEffect(() => {
    fetchSettings()
  }, [])

  async function fetchSettings() {
    try {
      const res = await fetch('/api/user/profile')
      if (res.ok) {
        const data = await res.json()
        setSettings(data)
      }
    } catch (error) {
      console.error('Failed to fetch settings:', error)
    } finally {
      setLoading(false)
    }
  }

  async function handleSaveProfile(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSaving(true)

    const formData = new FormData(e.currentTarget)

    try {
      const res = await fetch('/api/user/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.get('name'),
          bio: formData.get('bio'),
          avatar: formData.get('avatar'),
        }),
      })

      if (res.ok) {
        alert('Profile updated successfully!')
      }
    } catch (error) {
      alert('Failed to update profile')
    } finally {
      setSaving(false)
    }
  }

  async function handleSaveTheme(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSaving(true)

    const formData = new FormData(e.currentTarget)

    try {
      const res = await fetch('/api/user/theme', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          theme: formData.get('theme'),
          accentColor: formData.get('accentColor'),
          buttonRadius: formData.get('buttonRadius'),
          fontFamily: formData.get('fontFamily'),
          backgroundValue: formData.get('backgroundValue'),
        }),
      })

      if (res.ok) {
        alert('Theme updated successfully!')
        fetchSettings()
      }
    } catch (error) {
      alert('Failed to update theme')
    } finally {
      setSaving(false)
    }
  }

  async function handleExportData() {
    try {
      const res = await fetch('/api/user/export')
      if (res.ok) {
        const blob = await res.blob()
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `linkmanager-data-${Date.now()}.json`
        document.body.appendChild(a)
        a.click()
        window.URL.revokeObjectURL(url)
        document.body.removeChild(a)
      } else {
        alert('Failed to export data')
      }
    } catch (error) {
      alert('Failed to export data')
    }
  }

  async function handleDeleteAccount() {
    if (deletePassword.length < 6) {
      alert('Please enter your password')
      return
    }

    if (deleteConfirmation !== 'DELETE') {
      alert('Please type DELETE to confirm')
      return
    }

    setDeleting(true)

    try {
      const res = await fetch('/api/user/delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          password: deletePassword,
          confirmation: deleteConfirmation,
        }),
      })

      if (res.ok) {
        alert('Account deleted successfully. You will be redirected to the homepage.')
        window.location.href = '/'
      } else {
        const data = await res.json()
        alert(data.error || 'Failed to delete account')
      }
    } catch (error) {
      alert('Failed to delete account')
    } finally {
      setDeleting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-muted-foreground">Loading settings...</div>
      </div>
    )
  }

  if (!settings) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-muted-foreground">Failed to load settings</div>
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
          <h1 className="text-xl font-bold">Settings</h1>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl space-y-8">
        {/* Profile Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Profile</CardTitle>
            <CardDescription>Update your public profile information</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" name="name" defaultValue={settings.name} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                <Input
                  id="bio"
                  name="bio"
                  defaultValue={settings.bio}
                  placeholder="Tell people about yourself"
                  maxLength={500}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="avatar">Avatar URL</Label>
                <Input
                  id="avatar"
                  name="avatar"
                  type="url"
                  defaultValue={settings.avatar}
                  placeholder="https://example.com/avatar.jpg"
                />
              </div>
              <Button type="submit" disabled={saving}>
                {saving ? 'Saving...' : 'Save Profile'}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Theme Settings */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Palette className="h-5 w-5" />
              <CardTitle>Theme Customization</CardTitle>
            </div>
            <CardDescription>Customize the look of your public page</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSaveTheme} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="theme">Theme</Label>
                <select
                  id="theme"
                  name="theme"
                  defaultValue={settings.theme}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="accentColor">Accent Color</Label>
                <div className="flex gap-2">
                  <Input
                    id="accentColor"
                    name="accentColor"
                    type="color"
                    defaultValue={settings.accentColor}
                    className="w-20 h-10"
                  />
                  <Input
                    type="text"
                    defaultValue={settings.accentColor}
                    className="flex-1"
                    readOnly
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="buttonRadius">Button Style</Label>
                <select
                  id="buttonRadius"
                  name="buttonRadius"
                  defaultValue={settings.buttonRadius}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {BUTTON_RADIUS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="fontFamily">Font</Label>
                <select
                  id="fontFamily"
                  name="fontFamily"
                  defaultValue={settings.fontFamily}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {FONT_FAMILIES.map((font) => (
                    <option key={font.value} value={font.value}>
                      {font.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="backgroundValue">Background Color</Label>
                <div className="flex gap-2">
                  <Input
                    id="backgroundValue"
                    name="backgroundValue"
                    type="color"
                    defaultValue={settings.backgroundValue}
                    className="w-20 h-10"
                  />
                  <Input
                    type="text"
                    defaultValue={settings.backgroundValue}
                    className="flex-1"
                    readOnly
                  />
                </div>
              </div>

              <Button type="submit" disabled={saving}>
                {saving ? 'Saving...' : 'Save Theme'}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Data & Privacy */}
        <Card>
          <CardHeader>
            <CardTitle>Data & Privacy</CardTitle>
            <CardDescription>Manage your data and privacy settings (GDPR)</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start justify-between p-4 border rounded-lg">
              <div className="space-y-1">
                <h3 className="font-semibold">Export Your Data</h3>
                <p className="text-sm text-muted-foreground">
                  Download all your data in JSON format
                </p>
              </div>
              <Button onClick={handleExportData} variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>

            <div className="flex items-start justify-between p-4 border rounded-lg">
              <div className="space-y-1">
                <h3 className="font-semibold">Privacy Policy</h3>
                <p className="text-sm text-muted-foreground">
                  Read our privacy policy and terms of service
                </p>
              </div>
              <div className="flex gap-2">
                <Link href="/privacy" target="_blank">
                  <Button variant="outline" size="sm">Privacy</Button>
                </Link>
                <Link href="/terms" target="_blank">
                  <Button variant="outline" size="sm">Terms</Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Danger Zone */}
        <Card className="border-destructive">
          <CardHeader>
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-destructive" />
              <CardTitle className="text-destructive">Danger Zone</CardTitle>
            </div>
            <CardDescription>Irreversible actions - proceed with caution</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {!showDeleteConfirm ? (
              <div className="flex items-start justify-between p-4 border border-destructive rounded-lg">
                <div className="space-y-1">
                  <h3 className="font-semibold">Delete Account</h3>
                  <p className="text-sm text-muted-foreground">
                    Permanently delete your account and all data
                  </p>
                </div>
                <Button
                  onClick={() => setShowDeleteConfirm(true)}
                  variant="destructive"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete Account
                </Button>
              </div>
            ) : (
              <div className="p-4 border border-destructive rounded-lg space-y-4">
                <div className="space-y-2">
                  <h3 className="font-semibold text-destructive">⚠️ Confirm Account Deletion</h3>
                  <p className="text-sm text-muted-foreground">
                    This action cannot be undone. All your links, analytics, and data will be permanently deleted.
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="deletePassword">Enter your password</Label>
                  <Input
                    id="deletePassword"
                    type="password"
                    value={deletePassword}
                    onChange={(e) => setDeletePassword(e.target.value)}
                    placeholder="Your password"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="deleteConfirmation">Type DELETE to confirm</Label>
                  <Input
                    id="deleteConfirmation"
                    value={deleteConfirmation}
                    onChange={(e) => setDeleteConfirmation(e.target.value)}
                    placeholder="DELETE"
                  />
                </div>

                <div className="flex gap-2">
                  <Button
                    onClick={handleDeleteAccount}
                    disabled={deleting || deletePassword.length < 6 || deleteConfirmation !== 'DELETE'}
                    variant="destructive"
                  >
                    {deleting ? 'Deleting...' : 'Permanently Delete Account'}
                  </Button>
                  <Button
                    onClick={() => {
                      setShowDeleteConfirm(false)
                      setDeletePassword('')
                      setDeleteConfirmation('')
                    }}
                    variant="outline"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
