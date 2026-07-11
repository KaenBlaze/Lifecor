import { HelpCircle, Plus, Trash2, User } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { PageHeader } from '@/components/ui/PageHeader'
import { ConfirmModal, Modal } from '@/components/ui/Modal'
import { useApp } from '@/context/AppContext'
import type { Beneficiary } from '@/types'

export function BeneficiariesPage() {
  const { beneficiaries, updateBeneficiaries, addToast } = useApp()
  const navigate = useNavigate()
  const [editModal, setEditModal] = useState<Beneficiary | null>(null)
  const [addModal, setAddModal] = useState(false)
  const [removeId, setRemoveId] = useState<string | null>(null)
  const [form, setForm] = useState<Partial<Beneficiary>>({})

  const totalAllocation = beneficiaries.reduce((s, b) => s + b.allocation, 0)

  const openEdit = (b: Beneficiary) => {
    setForm({ ...b })
    setEditModal(b)
  }

  const openAdd = () => {
    setForm({ name: '', relationship: '', type: 'primary', allocation: 0 })
    setAddModal(true)
  }

  const saveBeneficiary = () => {
    if (!form.name || !form.relationship) {
      addToast('error', 'Name and relationship are required')
      return
    }

    let next: Beneficiary[]
    if (editModal) {
      next = beneficiaries.map((b) =>
        b.id === editModal.id ? { ...b, ...form, allocation: form.allocation ?? b.allocation } : b,
      )
    } else {
      next = [
        ...beneficiaries,
        {
          id: `ben-${Date.now()}`,
          name: form.name!,
          relationship: form.relationship!,
          type: (form.type as 'primary' | 'contingent') ?? 'primary',
          allocation: form.allocation ?? 0,
          dob: form.dob,
        },
      ]
    }

    const total = next.reduce((s, b) => s + b.allocation, 0)
    if (total !== 100) {
      addToast('error', `Allocations must total 100% (currently ${total}%)`)
      return
    }

    updateBeneficiaries(next)
    addToast('success', 'Beneficiaries saved')
    setEditModal(null)
    setAddModal(false)
  }

  const handleRemove = () => {
    if (!removeId) return
    const next = beneficiaries.filter((b) => b.id !== removeId)
    if (next.length === 0) {
      addToast('error', 'You must have at least one beneficiary')
      setRemoveId(null)
      return
    }
    updateBeneficiaries(next)
    addToast('success', 'Beneficiary removed')
    setRemoveId(null)
  }

  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex items-start justify-between gap-4">
        <PageHeader
          className="mb-0"
          title="Beneficiaries"
          description="Manage who receives your policy benefit."
        />
        <Button onClick={openAdd}>
          <Plus className="h-4 w-4" />
          Add beneficiary
        </Button>
      </div>

      {/* Allocation visual */}
      <Card>
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium">Total allocation</span>
          <span
            className={`font-bold ${totalAllocation === 100 ? 'text-lifecor-success' : 'text-red-500'}`}
          >
            {totalAllocation}%
          </span>
        </div>
        <div className="mt-2 h-3 overflow-hidden rounded-full bg-gray-100">
          <div
            className={`h-full rounded-full transition-all ${totalAllocation === 100 ? 'bg-lifecor-orange' : 'bg-red-400'}`}
            style={{ width: `${Math.min(totalAllocation, 100)}%` }}
          />
        </div>
        {totalAllocation !== 100 && (
          <p className="form-hint mt-2 text-red-600">Allocations must total exactly 100%</p>
        )}
      </Card>

      <div className="space-y-3">
        {beneficiaries.map((b) => (
          <Card key={b.id}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="rounded-full bg-gray-100 p-3">
                  <User className="h-5 w-5 text-gray-500" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{b.name}</p>
                  <p className="text-sm text-gray-500">
                    {b.relationship} · {b.type}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="metric-value">{b.allocation}%</span>
                <div className="flex gap-2">
                  <Button variant="outline" className="!px-3 !py-1.5 text-xs" onClick={() => openEdit(b)}>
                    Edit
                  </Button>
                  <button
                    onClick={() => setRemoveId(b.id)}
                    className="rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-500"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <button
        onClick={() => navigate('/jessica')}
        className="flex items-center gap-2 text-sm text-lifecor-orange hover:underline"
      >
        <HelpCircle className="h-4 w-4" />
        Not sure how this works? Ask Jessica
      </button>

      <BeneficiaryFormModal
        open={!!editModal || addModal}
        onClose={() => {
          setEditModal(null)
          setAddModal(false)
        }}
        form={form}
        setForm={setForm}
        onSave={saveBeneficiary}
        title={editModal ? 'Edit beneficiary' : 'Add beneficiary'}
      />

      <ConfirmModal
        open={!!removeId}
        onClose={() => setRemoveId(null)}
        onConfirm={handleRemove}
        title="Remove beneficiary"
        message="Are you sure? You'll need to reallocate the remaining percentage to total 100%."
        confirmLabel="Remove"
        danger
      />
    </div>
  )
}

function BeneficiaryFormModal({
  open,
  onClose,
  form,
  setForm,
  onSave,
  title,
}: {
  open: boolean
  onClose: () => void
  form: Partial<Beneficiary>
  setForm: (f: Partial<Beneficiary>) => void
  onSave: () => void
  title: string
}) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      size="md"
      footer={
        <>
          <Button variant="outline" className="w-full sm:w-auto" onClick={onClose}>
            Cancel
          </Button>
          <Button className="w-full sm:min-w-[8rem] sm:w-auto" onClick={onSave}>
            Save beneficiary
          </Button>
        </>
      }
    >
      <div className="space-y-6">
        <div className="space-y-5 rounded-lg border border-gray-100 bg-gray-50/40 p-4">
          <p className="form-section-title">Personal details</p>
          <Field label="Full name" value={form.name ?? ''} onChange={(v) => setForm({ ...form, name: v })} />
          <Field
            label="Relationship"
            value={form.relationship ?? ''}
            onChange={(v) => setForm({ ...form, relationship: v })}
          />
        </div>

        <div className="space-y-5 rounded-lg border border-gray-100 p-4">
          <div>
            <p className="form-section-title">Beneficiary type</p>
            <p className="form-section-lead">Primary beneficiaries receive proceeds first.</p>
          </div>
          <div>
            <label className="form-label">Type</label>
            <select
              value={form.type ?? 'primary'}
              onChange={(e) => setForm({ ...form, type: e.target.value as 'primary' | 'contingent' })}
              className="form-input"
            >
              <option value="primary">Primary</option>
              <option value="contingent">Contingent</option>
            </select>
          </div>
          <Field
            label="Allocation %"
            type="number"
            value={String(form.allocation ?? '')}
            onChange={(v) => setForm({ ...form, allocation: Number(v) })}
            hint="Primary and contingent beneficiaries must total 100%."
          />
        </div>
      </div>
    </Modal>
  )
}

function Field({
  label,
  value,
  onChange,
  type = 'text',
  hint,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  type?: string
  hint?: string
}) {
  return (
    <div>
      <label className="form-label">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="form-input"
      />
      {hint ? <p className="form-hint">{hint}</p> : null}
    </div>
  )
}
