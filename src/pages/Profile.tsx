import { Bell, Lock, LogOut, Mail, MapPin, Phone, Shield, User } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Switch } from '@/components/ui/Toggle'
import { useApp } from '@/context/AppContext'

export function ProfilePage() {
  const { user, updateProfile, logout, addToast } = useApp()
  const navigate = useNavigate()
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({ ...user })
  const [emailNotif, setEmailNotif] = useState(true)
  const [smsNotif, setSmsNotif] = useState(true)
  const [twoFa, setTwoFa] = useState(false)
  const [saving, setSaving] = useState(false)

  const handleSave = async () => {
    setSaving(true)
    await new Promise((r) => setTimeout(r, 800))
    updateProfile(form)
    setSaving(false)
    setEditing(false)
    addToast('success', 'Profile updated')
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="animate-fade-in mx-auto max-w-2xl space-y-6">
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-lifecor-orange text-xl font-bold text-white">
          JD
        </div>
        <div>
          <h1 className="page-title">{user.name}</h1>
          <p className="page-lead">Policyholder · {user.state}</p>
        </div>
      </div>

      <Card>
        <div className="flex items-center justify-between">
          <h3 className="form-section-title flex items-center gap-2">
            <User className="h-4 w-4" />
            Personal Information
          </h3>
          {!editing ? (
            <Button variant="outline" className="!px-3 !py-1.5 text-xs" onClick={() => setEditing(true)}>
              Edit
            </Button>
          ) : (
            <div className="flex gap-2">
              <Button variant="outline" className="!px-3 !py-1.5 text-xs" onClick={() => setEditing(false)}>
                Cancel
              </Button>
              <Button className="!px-3 !py-1.5 text-xs" loading={saving} onClick={handleSave}>
                Save
              </Button>
            </div>
          )}
        </div>

        <div className="mt-5 space-y-5">
          <ProfileField
            icon={<User className="h-4 w-4" />}
            label="Full name"
            value={form.name}
            editing={editing}
            onChange={(v) => setForm({ ...form, name: v })}
          />
          <ProfileField
            icon={<Mail className="h-4 w-4" />}
            label="Email"
            value={form.email}
            editing={editing}
            onChange={(v) => setForm({ ...form, email: v })}
          />
          <ProfileField
            icon={<Phone className="h-4 w-4" />}
            label="Phone"
            value={form.phone}
            editing={editing}
            onChange={(v) => setForm({ ...form, phone: v })}
          />
          <ProfileField
            icon={<MapPin className="h-4 w-4" />}
            label="Address"
            value={`${form.address}, ${form.city}, ${form.state} ${form.zip}`}
            editing={editing}
            onChange={(v) => setForm({ ...form, address: v })}
          />
        </div>

        {editing && (
          <p className="form-hint mt-4">
            Does this change affect your policy? Jessica can confirm.
          </p>
        )}
      </Card>

      <Card>
        <h3 className="form-section-title flex items-center gap-2">
          <Lock className="h-4 w-4" />
          Security
        </h3>
        <div className="mt-4 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-700">Two-factor authentication</span>
            <Switch checked={twoFa} onChange={setTwoFa} />
          </div>
          <Button variant="outline" className="text-xs" onClick={() => addToast('info', 'Password reset email sent')}>
            Change password
          </Button>
        </div>
      </Card>

      <Card>
        <h3 className="form-section-title flex items-center gap-2">
          <Bell className="h-4 w-4" />
          Communication Preferences
        </h3>
        <div className="mt-4 space-y-3">
          <Switch checked={emailNotif} onChange={setEmailNotif} label="Email notifications" />
          <Switch checked={smsNotif} onChange={setSmsNotif} label="SMS notifications" />
        </div>
      </Card>

      <Card>
        <h3 className="form-section-title flex items-center gap-2">
          <Shield className="h-4 w-4" />
          Legal
        </h3>
        <div className="mt-3 space-y-2 text-sm">
          {['Privacy Policy', 'Terms of Service', 'Licensing Disclosures'].map((link) => (
            <button
              key={link}
              onClick={() => addToast('info', `Opening ${link}`)}
              className="block text-lifecor-orange hover:underline"
            >
              {link}
            </button>
          ))}
        </div>
      </Card>

      <Button variant="outline" className="w-full text-red-600 hover:bg-red-50" onClick={handleLogout}>
        <LogOut className="h-4 w-4" />
        Log out
      </Button>
    </div>
  )
}

function ProfileField({
  icon,
  label,
  value,
  editing,
  onChange,
}: {
  icon: React.ReactNode
  label: string
  value: string
  editing: boolean
  onChange: (v: string) => void
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 text-gray-400">{icon}</span>
      <div className="flex-1">
        <p className="form-label !mb-0">{label}</p>
        {editing ? (
          <input
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="form-input mt-1.5"
          />
        ) : (
          <p className="text-sm font-medium text-gray-900">{value}</p>
        )}
      </div>
    </div>
  )
}
