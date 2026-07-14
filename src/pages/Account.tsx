import { Bell, FileText, Lock, LogOut, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Modal } from '@/components/ui/Modal'
import { Switch } from '@/components/ui/Toggle'
import { useApp } from '@/context/AppContext'
import { formatDate } from '@/data/mock'

const COMM_PREFS = [
  { key: 'emailPolicy', label: 'Policy updates', channel: 'Email', defaultOn: true },
  { key: 'smsPayments', label: 'Payment reminders', channel: 'SMS', defaultOn: true },
  { key: 'pushService', label: 'Service notifications', channel: 'Push', defaultOn: false },
  { key: 'emailMarketing', label: 'Product news & offers', channel: 'Email', defaultOn: false },
] as const

const cardClass =
  'rounded-[20px] border border-[rgba(220,215,205,0.7)] bg-[#FDFCF8] p-6 shadow-[0px_1px_2px_rgba(15,25,18,0.04),0px_8px_24px_-12px_rgba(15,25,18,0.08)]'

const inputCls =
  'w-full rounded-2xl border border-[#DCD7CD] bg-[#F9F3E6] px-3 py-2.5 text-base leading-5 text-[#0A140E] focus:border-[#FF2200] focus:outline-none focus:ring-2 focus:ring-[#FF2200]/20 md:text-sm'

const labelCls = 'mb-1.5 block text-[11.2px] font-semibold tracking-[1.344px] text-[#4D5950] uppercase'

const btnPrimary =
  'inline-flex items-center justify-center gap-2 rounded-full bg-[#FF2200] px-5 py-2.5 text-sm font-medium text-[#FCFCFC] shadow-[0px_2px_6px_rgba(15,25,18,0.06),0px_24px_48px_-20px_rgba(15,25,18,0.18)] transition hover:bg-[#e01e00] disabled:opacity-60'

const btnOutline =
  'inline-flex items-center justify-center gap-2 rounded-full border border-[#DCD7CD] bg-[#F9F3E6] px-5 py-2.5 text-sm font-medium text-[#0A140E] transition hover:border-[#FF2200]/40'

const btnGhost =
  'inline-flex min-h-10 items-center justify-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-[#FF2200] transition hover:bg-[rgba(244,102,34,0.08)] md:min-h-0 md:py-1.5'

export function AccountPage() {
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
    await new Promise((r) => setTimeout(r, 900))
    updateProfile(form)
    setSaving(false)
    setEditOpen(false)
    addToast('success', 'Account updated')
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="animate-fade-in mx-auto max-w-[1152px] space-y-6 py-2">
      <div>
        <p className="text-xs font-semibold tracking-[1.92px] text-[#FF2200] uppercase">Account</p>
        <h1 className="mt-2 font-display text-[1.75rem] font-semibold leading-[1.25] tracking-[-1.1px] text-[#0A140E] sm:text-[2rem] md:text-[44px] md:leading-[55px]">
          Account
        </h1>
        <p className="mt-2 max-w-xl text-base leading-6 text-[#4D5950]">Your details, security, and preferences.</p>
      </div>

      <div className={cardClass}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FF2200] font-display text-lg font-semibold text-white">
              {user.name
                .split(' ')
                .map((n) => n[0])
                .join('')}
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold tracking-[-0.5px] text-[#0A140E]">{user.name}</h2>
              <p className="text-sm text-[#4D5950]">Policyholder · Born {formatDate(user.dob)}</p>
            </div>
          </div>
          <button type="button" className={btnOutline} onClick={() => setEditOpen(true)}>
            Edit
          </button>
        </div>

        <dl className="mt-6 grid gap-4 border-t border-[rgba(220,215,205,0.7)] pt-6 sm:grid-cols-2">
          <InfoRow icon={<Mail className="h-4 w-4" />} label="Email" value={user.email} />
          <InfoRow icon={<Phone className="h-4 w-4" />} label="Phone" value={user.phone} />
          <InfoRow
            icon={<MapPin className="h-4 w-4" />}
            label="Address"
            value={`${user.address}, ${user.city}, ${user.state} ${user.zip}`}
          />
          <InfoRow icon={<FileText className="h-4 w-4" />} label="Date of birth" value={formatDate(user.dob)} />
        </dl>

        <div className="mt-5 flex items-start gap-2 rounded-2xl bg-[rgba(236,231,221,0.5)] px-4 py-3 text-sm text-[rgba(10,20,14,0.85)]">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#163824]" />
          Does an address change affect your policy? Jessica can confirm what needs to update.
        </div>
      </div>

      <div className={cardClass}>
        <h2 className="font-display text-base font-semibold tracking-[-0.4px] text-[#0A140E]">Security</h2>
        <div className="mt-4 divide-y divide-[rgba(220,215,205,0.7)]">
          <SettingRow
            icon={<Lock className="h-4 w-4 text-[#4D5950]" />}
            title="Password"
            subtitle="Last changed 3 months ago"
            action={
              <button
                type="button"
                className={btnGhost}
                onClick={() => addToast('info', 'Password reset link sent to your email')}
              >
                Change
              </button>
            }
          />
          <SettingRow
            icon={<ShieldCheck className="h-4 w-4 text-[#4D5950]" />}
            title="Two-factor authentication"
            subtitle="Add an extra layer of security"
            action={
              <button type="button" className={btnGhost} onClick={() => addToast('success', '2FA setup started')}>
                Enable
              </button>
            }
          />
        </div>
      </div>

      <div className={cardClass}>
        <div className="flex items-center gap-2">
          <Bell className="h-4 w-4 text-[#4D5950]" />
          <h2 className="font-display text-base font-semibold tracking-[-0.4px] text-[#0A140E]">
            Communication preferences
          </h2>
        </div>
        <div className="mt-4 divide-y divide-[rgba(220,215,205,0.7)]">
          {COMM_PREFS.map((pref) => (
            <div key={pref.key} className="flex items-center justify-between py-3.5">
              <div>
                <p className="text-sm font-medium text-[#0A140E]">{pref.label}</p>
                <p className="text-xs text-[#4D5950]">via {pref.channel}</p>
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
      </div>

      <div className={cardClass}>
        <h2 className="font-display text-base font-semibold tracking-[-0.4px] text-[#0A140E]">Legal</h2>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {['Privacy Policy', 'Terms of Service', 'Licensing & Disclosures'].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => addToast('info', `Opening ${item}...`)}
              className="text-[#4D5950] transition hover:text-[#163824] hover:underline"
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <button type="button" className={btnOutline} onClick={handleLogout}>
        <LogOut className="h-4 w-4" />
        Log out
      </button>

      <Modal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        title="Edit personal information"
        size="lg"
        footer={
          <>
            <button type="button" className={`${btnOutline} w-full sm:w-auto`} onClick={() => setEditOpen(false)}>
              Cancel
            </button>
            <button type="button" className={`${btnPrimary} w-full sm:w-auto`} disabled={saving} onClick={handleSave}>
              {saving && (
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              )}
              Save changes
            </button>
          </>
        }
      >
        <div className="space-y-4">
          <div>
            <label className={labelCls}>Full name</label>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputCls} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelCls}>Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Phone</label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className={inputCls}
              />
            </div>
          </div>
          <div>
            <label className={labelCls}>Street address</label>
            <input
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className={inputCls}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className={labelCls}>City</label>
              <input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>State</label>
              <input value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>ZIP</label>
              <input value={form.zip} onChange={(e) => setForm({ ...form, zip: e.target.value })} className={inputCls} />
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
      <span className="mt-0.5 text-[#4D5950]">{icon}</span>
      <div>
        <dt className="text-[10.88px] font-semibold tracking-[1.5232px] text-[#4D5950] uppercase">{label}</dt>
        <dd className="mt-0.5 text-sm font-medium text-[#0A140E]">{value}</dd>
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
          <p className="text-sm font-medium text-[#0A140E]">{title}</p>
          <p className="text-xs text-[#4D5950]">{subtitle}</p>
        </div>
      </div>
      {action}
    </div>
  )
}
