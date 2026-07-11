import { Bell, FileText, Lock, LogOut, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Modal } from '@/components/ui/Modal'
import { PageHeader } from '@/components/ui/PageHeader'
import { Switch } from '@/components/ui/Toggle'
import { useApp } from '@/context/AppContext'
import { formatDate } from '@/data/mock'

const COMM_PREFS = [
  { key: 'emailPolicy', label: 'Policy updates', channel: 'Email', defaultOn: true },
  { key: 'smsPayments', label: 'Payment reminders', channel: 'SMS', defaultOn: true },
  { key: 'pushService', label: 'Service notifications', channel: 'Push', defaultOn: false },
  { key: 'emailMarketing', label: 'Product news & offers', channel: 'Email', defaultOn: false },
] as const

export function ProfilePage() {
  const { user, updateProfile, logout, addToast } = useApp()
  const navigate = useNavigate()

  const [editOpen, setEditOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone,
    address: user.address,
    city: user.city,
    state: user.state,
    zip: user.zip,
  })
  const [prefs, setPrefs] = useState<Record<string, boolean>>(
    Object.fromEntries(COMM_PREFS.map((p) => [p.key, p.defaultOn])),
  )

  const handleSave = async () => {
    setSaving(true)
    await new Promise((r) => setTimeout(r, 1000))
    updateProfile(form)
    setSaving(false)
    setEditOpen(false)
    addToast('success', 'Profile updated')
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="animate-fade-in space-y-6">
      <PageHeader title="Profile & Settings" description="Manage your personal information and preferences." />

      {/* Personal info */}
      <Card>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-lifecor-orange text-lg font-bold text-white">
              {user.name.split(' ').map((n) => n[0]).join('')}
            </div>
            <div>
              <h2 className="font-serif text-xl font-semibold text-gray-900">{user.name}</h2>
              <p className="text-sm text-gray-500">Policyholder · Born {formatDate(user.dob)}</p>
            </div>
          </div>
          <Button variant="outline" onClick={() => setEditOpen(true)}>
            Edit
          </Button>
        </div>

        <dl className="mt-6 grid gap-4 border-t border-gray-100 pt-6 sm:grid-cols-2">
          <InfoRow icon={<Mail className="h-4 w-4" />} label="Email" value={user.email} />
          <InfoRow icon={<Phone className="h-4 w-4" />} label="Phone" value={user.phone} />
          <InfoRow
            icon={<MapPin className="h-4 w-4" />}
            label="Address"
            value={`${user.address}, ${user.city}, ${user.state} ${user.zip}`}
          />
          <InfoRow
            icon={<FileText className="h-4 w-4" />}
            label="Date of birth"
            value={formatDate(user.dob)}
          />
        </dl>

        <div className="mt-5 flex items-start gap-2 rounded-lg bg-lifecor-cream/50 px-4 py-3 text-sm text-gray-600">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-lifecor-navy" />
          Does an address change affect your policy? Jessica can confirm what needs to update.
        </div>
      </Card>

      {/* Security */}
      <Card>
        <h2 className="form-section-title">Security</h2>
        <div className="mt-4 divide-y divide-gray-100">
          <SettingRow
            icon={<Lock className="h-4 w-4 text-gray-400" />}
            title="Password"
            subtitle="Last changed 3 months ago"
            action={
              <Button variant="ghost" onClick={() => addToast('info', 'Password reset link sent to your email')}>
                Change
              </Button>
            }
          />
          <SettingRow
            icon={<ShieldCheck className="h-4 w-4 text-gray-400" />}
            title="Two-factor authentication"
            subtitle="Add an extra layer of security to your account"
            action={
              <Button variant="ghost" onClick={() => addToast('success', '2FA setup started')}>
                Enable
              </Button>
            }
          />
        </div>
      </Card>

      {/* Communication preferences */}
      <Card>
        <div className="flex items-center gap-2">
          <Bell className="h-4 w-4 text-gray-400" />
          <h2 className="form-section-title">Communication preferences</h2>
        </div>
        <div className="mt-4 divide-y divide-gray-100">
          {COMM_PREFS.map((pref) => (
            <div key={pref.key} className="flex items-center justify-between py-3.5">
              <div>
                <p className="text-sm font-medium text-gray-800">{pref.label}</p>
                <p className="text-xs text-gray-500">via {pref.channel}</p>
              </div>
              <Switch
                checked={prefs[pref.key]}
                onChange={(next) => {
                  setPrefs((prev) => ({ ...prev, [pref.key]: next }))
                  addToast('success', `${pref.label} ${next ? 'enabled' : 'disabled'}`)
                }}
              />
            </div>
          ))}
        </div>
      </Card>

      {/* Legal */}
      <Card>
        <h2 className="form-section-title">Legal</h2>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {['Privacy Policy', 'Terms of Service', 'Licensing & Disclosures'].map((item) => (
            <button
              key={item}
              onClick={() => addToast('info', `Opening ${item}...`)}
              className="text-gray-500 transition hover:text-lifecor-orange hover:underline"
            >
              {item}
            </button>
          ))}
        </div>
      </Card>

      <Button variant="outline" className="w-full sm:w-auto" onClick={handleLogout}>
        <LogOut className="h-4 w-4" />
        Log out
      </Button>

      {/* Edit modal */}
      <Modal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        title="Edit personal information"
        size="lg"
        footer={
          <>
            <Button variant="outline" className="w-full sm:w-auto" onClick={() => setEditOpen(false)}>
              Cancel
            </Button>
            <Button loading={saving} className="w-full sm:w-auto" onClick={handleSave}>
              Save changes
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="form-label">Full name</label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="form-input"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="form-label">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="form-input"
              />
            </div>
            <div>
              <label className="form-label">Phone</label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="form-input"
              />
            </div>
          </div>
          <div>
            <label className="form-label">Street address</label>
            <input
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="form-input"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="form-label">City</label>
              <input
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="form-input"
              />
            </div>
            <div>
              <label className="form-label">State</label>
              <input
                value={form.state}
                onChange={(e) => setForm({ ...form, state: e.target.value })}
                className="form-input"
              />
            </div>
            <div>
              <label className="form-label">ZIP</label>
              <input
                value={form.zip}
                onChange={(e) => setForm({ ...form, zip: e.target.value })}
                className="form-input"
              />
            </div>
          </div>
        </div>
      </Modal>
    </div>
  )
}

function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 text-gray-400">{icon}</span>
      <div>
        <dt className="metric-label">{label}</dt>
        <dd className="mt-0.5 text-sm font-medium text-gray-900">{value}</dd>
      </div>
    </div>
  )
}

function SettingRow({
  icon,
  title,
  subtitle,
  action,
}: {
  icon: React.ReactNode
  title: string
  subtitle: string
  action: React.ReactNode
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-3.5">
      <div className="flex items-center gap-3">
        {icon}
        <div>
          <p className="text-sm font-medium text-gray-800">{title}</p>
          <p className="text-xs text-gray-500">{subtitle}</p>
        </div>
      </div>
      {action}
    </div>
  )
}
