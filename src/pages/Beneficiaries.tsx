import {
  Calendar,
  CheckCircle2,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Plus,
  Shield,
  Star,
  Trash2,
  UserPlus,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { ConfirmModal, ModalOverlay } from '@/components/ui/Modal'
import { useApp } from '@/context/AppContext'
import { formatDate } from '@/data/mock'
import { cn } from '@/lib/utils'
import type { Beneficiary } from '@/types'

interface FormState {
  firstName: string
  lastName: string
  relationship: string
  dob: string
  ssnLast4: string
  share: string
  email: string
  phone: string
  address: string
  type: 'primary' | 'contingent'
  note: string
}

const EMPTY: FormState = {
  firstName: '',
  lastName: '',
  relationship: '',
  dob: '',
  ssnLast4: '',
  share: '0',
  email: '',
  phone: '',
  address: '',
  type: 'primary',
  note: '',
}

const cardClass =
  'rounded-[20px] border border-[#E5E7EB]/70 bg-[#FFFFFF] shadow-[0px_1px_2px_rgba(15,25,18,0.04),0px_8px_24px_-12px_rgba(15,25,18,0.08)]'

export function BeneficiariesPage() {
  const { beneficiaries, updateBeneficiaries, addToast } = useApp()
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Beneficiary | null>(null)
  const [form, setForm] = useState<FormState>(EMPTY)
  const [removeId, setRemoveId] = useState<string | null>(null)

  const primary = beneficiaries.filter((b) => b.type === 'primary')
  const contingent = beneficiaries.filter((b) => b.type === 'contingent')
  const primaryTotal = primary.reduce((s, b) => s + b.allocation, 0)
  const contingentTotal = contingent.reduce((s, b) => s + b.allocation, 0)

  const openAdd = () => {
    setEditing(null)
    setForm(EMPTY)
    setModalOpen(true)
  }

  const openEdit = (b: Beneficiary) => {
    const [firstName, ...rest] = b.name.split(' ')
    setEditing(b)
    setForm({
      firstName,
      lastName: rest.join(' '),
      relationship: b.relationship,
      dob: b.dob ?? '',
      ssnLast4: b.ssnLast4 ?? '',
      share: String(b.allocation),
      email: b.email ?? '',
      phone: b.phone ?? '',
      address: b.address ?? '',
      type: b.type,
      note: b.note ?? '',
    })
    setModalOpen(true)
  }

  const save = () => {
    const name = `${form.firstName} ${form.lastName}`.trim()
    if (!name || !form.relationship) {
      addToast('error', 'Name and relationship are required')
      return
    }
    const allocation = Number(form.share) || 0
    const record: Beneficiary = {
      id: editing?.id ?? `ben-${Date.now()}`,
      name,
      relationship: form.relationship,
      type: form.type,
      allocation,
      dob: form.dob || undefined,
      ssnLast4: form.ssnLast4 || undefined,
      email: form.email || undefined,
      phone: form.phone || undefined,
      address: form.address || undefined,
      note: form.note || undefined,
    }
    const next = editing
      ? beneficiaries.map((b) => (b.id === editing.id ? record : b))
      : [...beneficiaries, record]

    const primarySum = next.filter((b) => b.type === 'primary').reduce((s, b) => s + b.allocation, 0)
    if (primarySum !== 100) {
      addToast('error', `Primary shares must total 100% (currently ${primarySum}%)`)
      return
    }
    updateBeneficiaries(next)
    addToast('success', 'Beneficiaries saved')
    setModalOpen(false)
  }

  const handleRemove = () => {
    if (!removeId) return
    const next = beneficiaries.filter((b) => b.id !== removeId)
    if (next.filter((b) => b.type === 'primary').length === 0) {
      addToast('error', 'You must have at least one primary beneficiary')
      setRemoveId(null)
      return
    }
    updateBeneficiaries(next)
    addToast('success', 'Beneficiary removed')
    setRemoveId(null)
  }

  return (
    <div className="animate-fade-in space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-xl">
          <p className="text-xs font-semibold tracking-[1.92px] text-[#FF2200] uppercase">
            Who you're protecting
          </p>
          <h1 className="mt-2 font-sans text-[1.75rem] font-semibold leading-[1.25] tracking-[-1.1px] text-[#163824] sm:text-[2rem] md:text-[44px] md:leading-[55px]">
            Beneficiaries
          </h1>
          <p className="mt-2 text-base leading-6 text-[#6B7280]">
            Designate who receives your policy payout. Primary shares must total 100%. Contingent
            beneficiaries receive the payout if no primary is living.
          </p>
        </div>
        <button
          onClick={openAdd}
          className="flex h-9 items-center gap-1.5 rounded-full bg-[#FF2200] px-4 text-sm font-medium text-[#FCFCFC] shadow-[0px_1px_2px_rgba(15,25,18,0.04),0px_8px_24px_-12px_rgba(15,25,18,0.08)] transition hover:bg-[#e01e00]"
        >
          <Plus className="h-4 w-4" strokeWidth={1.75} />
          Add beneficiary
        </button>
      </div>

      {/* Allocation cards */}
      <div className="grid gap-4 lg:grid-cols-2">
        <AllocationCard
          label="Primary allocation"
          total={primaryTotal}
          caption="Receives payout first"
        />
        <AllocationCard
          label="Contingent allocation"
          total={contingentTotal}
          caption="Receives if no primary lives"
        />
      </div>

      {/* Primary beneficiaries */}
      <section>
        <h2 className="font-sans text-lg font-semibold tracking-[-0.45px] text-[#163824]">
          Primary beneficiaries
        </h2>
        <div className="mt-3 space-y-3">
          {primary.map((b) => (
            <BeneficiaryCard
              key={b.id}
              b={b}
              onEdit={() => openEdit(b)}
              onRemove={() => setRemoveId(b.id)}
            />
          ))}
          {primary.length === 0 && (
            <EmptyRow text="Add a primary beneficiary to receive your payout." />
          )}
        </div>
      </section>

      {/* Contingent beneficiaries */}
      <section>
        <h2 className="font-sans text-lg font-semibold tracking-[-0.45px] text-[#163824]">
          Contingent beneficiaries
        </h2>
        <div className="mt-3 space-y-3">
          {contingent.map((b) => (
            <BeneficiaryCard
              key={b.id}
              b={b}
              onEdit={() => openEdit(b)}
              onRemove={() => setRemoveId(b.id)}
            />
          ))}
          {contingent.length === 0 && (
            <EmptyRow text="Add a contingent beneficiary as a safety net." />
          )}
        </div>
      </section>

      {modalOpen && (
        <BeneficiaryModal
          form={form}
          setForm={setForm}
          editing={!!editing}
          onClose={() => setModalOpen(false)}
          onSave={save}
        />
      )}

      <ConfirmModal
        open={!!removeId}
        onClose={() => setRemoveId(null)}
        onConfirm={handleRemove}
        title="Remove beneficiary"
        message="Are you sure? You'll need to reallocate the remaining percentage so primary shares total 100%."
        confirmLabel="Remove"
        danger
      />
    </div>
  )
}

function AllocationCard({
  label,
  total,
  caption,
}: {
  label: string
  total: number
  caption: string
}) {
  const balanced = total === 100 || total === 0
  return (
    <div className={cn(cardClass, 'p-5')}>
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-[11.2px] font-semibold tracking-[1.568px] text-[#6B7280] uppercase">
            {label}
          </p>
          <p className="mt-1 font-sans text-[30px] font-semibold leading-9 tracking-[-0.75px] text-[#163824]">
            {total}%
          </p>
          <p className="mt-0.5 text-xs leading-4 text-[#6B7280]">{caption}</p>
        </div>
        <span
          className={cn(
            'flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium',
            balanced
              ? 'bg-[rgba(204,221,204,0.6)] text-[#163824]'
              : 'bg-amber-50 text-lifecor-warning',
          )}
        >
          {balanced ? (
            <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={1.75} />
          ) : (
            <span className="h-1.5 w-1.5 rounded-full bg-lifecor-warning" />
          )}
          {balanced ? 'Balanced' : 'Needs 100%'}
        </span>
      </div>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#F8FAFC]">
        <div
          className="h-full rounded-full bg-[#163824] transition-all"
          style={{ width: `${Math.min(total, 100)}%` }}
        />
      </div>
    </div>
  )
}

function BeneficiaryCard({
  b,
  onEdit,
  onRemove,
}: {
  b: Beneficiary
  onEdit: () => void
  onRemove: () => void
}) {
  return (
    <div className={cn(cardClass, 'p-4 sm:p-5')}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <div className="flex items-start gap-3 sm:gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#163824] font-sans text-base font-semibold text-[#F5FFF9]">
            {b.name
              .split(' ')
              .map((n) => n[0])
              .join('')}
          </span>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-sans text-lg font-semibold tracking-[-0.45px] text-[#163824]">
                {b.name}
              </p>
              <span className="rounded-full bg-[#F8FAFC] px-2 py-0.5 text-[11px] font-medium leading-4 text-[rgba(22,56,36,0.7)]">
                {b.relationship}
              </span>
              <span className="flex items-center gap-1 rounded-full bg-[rgba(244,102,34,0.15)] px-2 py-0.5 text-[10px] font-semibold tracking-[0.5px] text-[#FF2200] uppercase">
                <Star className="h-3 w-3" strokeWidth={1.5} /> {b.type}
              </span>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-y-2 lg:grid-cols-2 lg:gap-x-8 lg:gap-y-1.5">
              <Field
                icon={<Calendar className="h-3.5 w-3.5" strokeWidth={1.75} />}
                label="DOB"
                value={b.dob ? formatDate(b.dob) : '-'}
              />
              <Field
                icon={<Shield className="h-3.5 w-3.5" strokeWidth={1.75} />}
                label="SSN"
                value={b.ssnLast4 ? `•••-••-${b.ssnLast4}` : '-'}
              />
              <Field
                icon={<Mail className="h-3.5 w-3.5" strokeWidth={1.75} />}
                label="Email"
                value={b.email ?? '-'}
              />
              <Field
                icon={<Phone className="h-3.5 w-3.5" strokeWidth={1.75} />}
                label="Phone"
                value={b.phone ?? '-'}
              />
              <Field
                icon={<MapPin className="h-3.5 w-3.5" strokeWidth={1.75} />}
                label="Address"
                value={b.address ?? '-'}
                wide
              />
            </div>

            {b.note && (
              <p className="mt-3 rounded-xl bg-[rgba(236,231,221,0.6)] px-3 py-2 text-xs leading-4 text-[rgba(22,56,36,0.7)]">
                {b.note}
              </p>
            )}
          </div>
        </div>

        <div className="flex shrink-0 items-center justify-between gap-3 border-t border-[#E5E7EB]/70 pt-3 sm:flex-col sm:items-end sm:justify-start sm:border-0 sm:pt-0">
          <span className="font-sans text-2xl font-semibold leading-8 tracking-[-0.6px] text-[#FF2200]">
            {b.allocation}%
          </span>
          <div className="flex gap-1">
            <button
              onClick={onEdit}
              className="flex h-10 w-10 items-center justify-center rounded-full text-[#6B7280] transition hover:bg-[rgba(236,231,221,0.6)] sm:h-8 sm:w-8"
              aria-label="Edit"
            >
              <Pencil className="h-4 w-4 sm:h-3.5 sm:w-3.5" strokeWidth={1.75} />
            </button>
            <button
              onClick={onRemove}
              className="flex h-10 w-10 items-center justify-center rounded-full text-[#6B7280] transition hover:bg-red-50 hover:text-red-500 sm:h-8 sm:w-8"
              aria-label="Remove"
            >
              <Trash2 className="h-4 w-4 sm:h-3.5 sm:w-3.5" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function Field({
  icon,
  label,
  value,
  wide,
}: {
  icon: React.ReactNode
  label: string
  value: string
  wide?: boolean
}) {
  return (
    <div className={cn('flex min-w-0 items-baseline gap-1.5', wide && 'lg:col-span-2')}>
      <span className="shrink-0 text-[rgba(22,56,36,0.7)]">{icon}</span>
      <span className="shrink-0 text-[10px] font-semibold tracking-[0.5px] text-[#6B7280] uppercase">
        {label}
      </span>
      <span className="min-w-0 break-words text-xs leading-4 text-[rgba(10,20,14,0.85)]">
        {value}
      </span>
    </div>
  )
}

function EmptyRow({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3 rounded-[20px] border border-dashed border-[#E5E7EB] bg-[rgba(253,252,248,0.5)] px-6 py-6 text-sm leading-5 text-[#6B7280]">
      <UserPlus className="h-4 w-4 shrink-0 text-[#6B7280]" strokeWidth={1.75} />
      {text}
    </div>
  )
}

const modalInputClass =
  'h-12 w-full rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] px-3 text-base text-[#163824] placeholder:text-[rgba(22,56,36,0.5)] focus:border-[#163824] focus:outline-none focus:ring-2 focus:ring-[#163824]/15 md:h-[41.6px] md:text-sm'

const modalLabelClass =
  'mb-1.5 block text-[11.2px] font-semibold leading-[17px] tracking-[1.344px] text-[#6B7280] uppercase'

function BeneficiaryModal({
  form,
  setForm,
  editing,
  onClose,
  onSave,
}: {
  form: FormState
  setForm: (f: FormState) => void
  editing: boolean
  onClose: () => void
  onSave: () => void
}) {
  const set = (k: keyof FormState, v: string) => setForm({ ...form, [k]: v })

  return (
    <ModalOverlay onClose={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        className="relative my-auto flex max-h-[min(90vh,815px)] w-full max-w-[672px] flex-col overflow-hidden rounded-3xl bg-[#FFFFFF] shadow-[0px_2px_6px_rgba(15,25,18,0.06),0px_24px_48px_-20px_rgba(15,25,18,0.18)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="flex shrink-0 items-center justify-between gap-3 border-b border-[#E5E7EB]/70 px-6 py-4"
          style={{ background: 'linear-gradient(135deg, #163824 0%, #002112 100%)' }}
        >
          <div className="flex min-w-0 items-center gap-3">
            <Shield className="h-5 w-5 shrink-0 text-[#FF2200]" strokeWidth={1.75} />
            <div className="min-w-0">
              <h3 className="font-sans text-lg font-normal leading-7 tracking-[-0.45px] text-[#F5FFF9]">
                {editing ? 'Edit beneficiary' : 'Add beneficiary'}
              </h3>
              <p className="text-xs leading-4 text-[rgba(249,245,234,0.7)]">
                All fields are encrypted and used only for policy administration.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#F5FFF9] transition hover:bg-white/20"
            aria-label="Close"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 pt-6 pb-2">
          <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
            <ModalField label="First name" value={form.firstName} onChange={(v) => set('firstName', v)} />
            <ModalField label="Last name" value={form.lastName} onChange={(v) => set('lastName', v)} />
            <ModalField
              label="Relationship"
              value={form.relationship}
              onChange={(v) => set('relationship', v)}
            />
            <ModalField
              label="Date of birth"
              type="date"
              value={form.dob}
              onChange={(v) => set('dob', v)}
            />
            <ModalField
              label="SSN (last 4)"
              value={form.ssnLast4}
              onChange={(v) => set('ssnLast4', v)}
              placeholder="1234"
            />
            <ModalField
              label="Share (%)"
              type="number"
              value={form.share}
              onChange={(v) => set('share', v)}
              placeholder="0"
            />
            <ModalField
              label="Email"
              type="email"
              value={form.email}
              onChange={(v) => set('email', v)}
            />
            <ModalField
              label="Phone"
              type="tel"
              value={form.phone}
              onChange={(v) => set('phone', v)}
            />
            <div className="sm:col-span-2">
              <ModalField
                label="Mailing address"
                value={form.address}
                onChange={(v) => set('address', v)}
                placeholder="Street, City, State ZIP"
              />
            </div>
          </div>

          <div className="mt-5">
            <p className={modalLabelClass}>Designation</p>
            <div className="mt-1.5 grid gap-2 sm:grid-cols-2">
              {(['primary', 'contingent'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => set('type', t)}
                  className={cn(
                    'rounded-2xl border px-4 py-3 text-left transition',
                    form.type === t
                      ? 'border-[#FF2200] bg-[rgba(244,102,34,0.1)]'
                      : 'border-[#E5E7EB] bg-[#F8FAFC] hover:border-[#E5E7EB]',
                  )}
                >
                  <p className="text-sm font-medium capitalize leading-5 text-[#163824]">{t}</p>
                  <p className="text-[11px] leading-4 text-[#6B7280]">
                    {t === 'primary' ? 'Receives payout first' : 'Receives if no primary lives'}
                  </p>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5">
            <p className={modalLabelClass}>Notes (optional)</p>
            <textarea
              rows={2}
              value={form.note}
              onChange={(e) => set('note', e.target.value)}
              placeholder="Any special instructions or preferred contact method."
              className="min-h-[61.6px] w-full resize-none rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] px-3 py-2.5 text-base leading-5 text-[#163824] placeholder:text-[rgba(22,56,36,0.5)] focus:border-[#163824] focus:outline-none focus:ring-2 focus:ring-[#163824]/15 md:text-sm"
            />
          </div>

          {/* Footer */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E7EB]/70 pt-4 pb-6">
            <p className="max-w-[382px] text-xs leading-4 text-[#6B7280]">
              You can update beneficiaries anytime. Changes take effect immediately.
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={onClose}
                className="flex h-[37.6px] items-center justify-center rounded-full border border-[#E5E7EB] px-4 text-sm text-[#163824] transition hover:bg-[#F8FAFC]"
              >
                Cancel
              </button>
              <button
                onClick={onSave}
                className="flex h-[37.6px] items-center justify-center rounded-full bg-[#FF2200] px-5 text-sm font-medium text-[#FCFCFC] shadow-[0px_1px_2px_rgba(15,25,18,0.04),0px_8px_24px_-12px_rgba(15,25,18,0.08)] transition hover:bg-[#e01e00]"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      </div>
    </ModalOverlay>
  )
}

function ModalField({
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  type?: string
  placeholder?: string
}) {
  return (
    <div>
      <label className={modalLabelClass}>{label}</label>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={modalInputClass}
      />
    </div>
  )
}
