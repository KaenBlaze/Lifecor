import { X } from 'lucide-react'
import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Button } from './Button'

interface ModalProps {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
  footer?: ReactNode
  size?: 'sm' | 'md' | 'lg'
  footerAlign?: 'end' | 'between'
}

/** Full-viewport overlay so blur covers the screen and the dialog stays centered. */
export function ModalOverlay({
  onClose,
  children,
}: {
  onClose: () => void
  children: ReactNode
}) {
  return createPortal(
    <div className="fixed inset-0 z-[200]" role="presentation">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden
      />
      <div className="absolute inset-0 overflow-y-auto overscroll-contain">
        <div className="flex min-h-full items-center justify-center p-4 sm:p-6">
          {children}
        </div>
      </div>
    </div>,
    document.body,
  )
}

export function Modal({
  open,
  onClose,
  title,
  children,
  footer,
  size = 'md',
  footerAlign = 'end',
}: ModalProps) {
  if (!open) return null

  const widths = { sm: 'max-w-sm', md: 'max-w-md', lg: 'max-w-lg' }

  return (
    <ModalOverlay onClose={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className={`relative my-auto flex max-h-[min(90dvh,720px)] w-full flex-col overflow-hidden rounded-[20px] border border-[#E8ECEF] bg-white shadow-[0_8px_24px_rgba(0,0,0,0.08)] ${widths[size]}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex shrink-0 items-center justify-between border-b border-[#E8ECEF] px-4 py-4 sm:px-6 sm:py-5">
          <h3 id="modal-title" className="pr-2 font-serif text-lg font-semibold text-[#21412E] sm:text-xl">
            {title}
          </h3>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-[#A1A9B3] transition hover:bg-gray-100 hover:text-[#6F7782]"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-5 sm:px-6 sm:py-6">
          {children}
        </div>
        {footer && <ModalFooter align={footerAlign}>{footer}</ModalFooter>}
      </div>
    </ModalOverlay>
  )
}

export function ModalFooter({
  children,
  align = 'end',
}: {
  children: ReactNode
  align?: 'end' | 'between'
}) {
  return (
    <div
      className={`modal-footer flex shrink-0 flex-col-reverse gap-3 border-t border-[#E8ECEF] bg-gray-50/60 px-4 py-4 sm:flex-row sm:items-center sm:px-6 ${
        align === 'between' ? 'sm:justify-between' : 'sm:justify-end'
      }`}
    >
      {children}
    </div>
  )
}

export function ConfirmModal({
  open,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel = 'Confirm',
  danger,
  loading,
}: {
  open: boolean
  onClose: () => void
  onConfirm: () => void
  title: string
  message: string
  confirmLabel?: string
  danger?: boolean
  loading?: boolean
}) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      footer={
        <>
          <Button variant="outline" className="w-full sm:w-auto" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant={danger ? 'danger' : 'primary'}
            loading={loading}
            className="w-full sm:min-w-[8rem] sm:w-auto"
            onClick={onConfirm}
          >
            {confirmLabel}
          </Button>
        </>
      }
    >
      <p className="text-sm leading-relaxed text-[#6F7782] md:text-[0.9375rem]">{message}</p>
    </Modal>
  )
}
