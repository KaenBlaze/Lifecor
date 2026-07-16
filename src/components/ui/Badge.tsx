type Status = 'Active' | 'Cancelled' | 'Pending' | 'paid' | 'failed'

const styles: Record<string, string> = {
  Active: 'bg-green-50 text-lifecor-success border-green-200',
  Cancelled: 'bg-red-50 text-red-600 border-red-200',
  Pending: 'bg-amber-50 text-lifecor-warning border-amber-200',
  paid: 'bg-green-50 text-lifecor-success',
  failed: 'bg-red-50 text-red-600',
}

export function Badge({ status, label }: { status: Status | string; label?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${styles[status] ?? 'bg-gray-50 text-[#6F7782] border-[#E8ECEF]'}`}
    >
      {label ?? status}
    </span>
  )
}
