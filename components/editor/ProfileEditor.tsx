'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { toast } from 'sonner'
import { Loader2, Upload } from 'lucide-react'
import { PhotoUpload } from '@/components/PhotoUpload'

export function ProfileEditor() {
    const [loading, setLoading] = useState(false)
    const [saving, setSaving] = useState(false)
    const [profile, setProfile] = useState({
        tagline: '',
        bio: '',
        location: '',
        avatarUrl: '',
        selectedTemplate: 'professional',
        socialLinks: [] as Array<{ platform: string; url: string }>,
    })

    useEffect(() => {
        fetchProfile()
    }, [])

    const fetchProfile = async () => {
        setLoading(true)
        try {
            const res = await fetch('/api/portfolio/profile')
            if (res.ok) {
                const data = await res.json()
                setProfile({
                    tagline: data.tagline || '',
                    bio: data.bio || '',
                    location: data.location || '',
                    avatarUrl: data.avatarUrl || data.imageUrl || '',
                    selectedTemplate: data.selectedTemplate || 'professional',
                    socialLinks: data.socialLinks || [],
                })
            }
        } catch (error) {
            toast.error('Failed to load profile')
        } finally {
            setLoading(false)
        }
    }

    const handleSave = async () => {
        setSaving(true)
        try {
            const res = await fetch('/api/portfolio/profile', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(profile),
            })

            if (res.ok) {
                toast.success('Profile updated successfully')
            } else {
                toast.error('Failed to update profile')
            }
        } catch (error) {
            toast.error('An error occurred')
        } finally {
            setSaving(false)
        }
    }

    const addSocialLink = () => {
        setProfile({
            ...profile,
            socialLinks: [...profile.socialLinks, { platform: 'github', url: '' }],
        })
    }

    if (loading) {
        return (
            <Card>
                <CardContent className="flex items-center justify-center py-12">
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </CardContent>
            </Card>
        )
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Profile Information</CardTitle>
                <CardDescription>Update your basic profile details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-4">
                    <Label>Profile Photo</Label>
                    <PhotoUpload
                        initialUrl={profile.avatarUrl}
                        onComplete={fetchProfile}
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="tagline">Tagline</Label>
                    <Input
                        id="tagline"
                        placeholder="e.g., Full-Stack Developer & Designer"
                        value={profile.tagline}
                        onChange={(e) => setProfile({ ...profile, tagline: e.target.value })}
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="bio">Bio</Label>
                    <Textarea
                        id="bio"
                        placeholder="Tell us about yourself..."
                        rows={4}
                        value={profile.bio}
                        onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input
                        id="location"
                        placeholder="e.g., San Francisco, CA"
                        value={profile.location}
                        onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="template">Portfolio Template</Label>
                    <select
                        id="template"
                        className="w-full border rounded-md p-2"
                        value={profile.selectedTemplate}
                        onChange={(e) => setProfile({ ...profile, selectedTemplate: e.target.value })}
                    >
                        <option value="professional">Professional</option>
                        <option value="modern">Modern</option>
                        <option value="creative">Creative</option>
                    </select>
                </div>

                <div className="pt-4">
                    <Button onClick={handleSave} disabled={saving}>
                        {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Save Profile
                    </Button>
                </div>
            </CardContent>
        </Card>
    )
}
