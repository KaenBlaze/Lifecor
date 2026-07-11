import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  DEMO_BENEFICIARIES,
  DEMO_PAYMENT_HISTORY,
  DEMO_PAYMENT_METHOD,
  DEMO_POLICY,
  DEMO_USER,
  INITIAL_ACTIVITY,
} from '@/data/mock'
import type {
  ActivityItem,
  Beneficiary,
  JessicaMessage,
  PaymentMethod,
  PaymentRecord,
  Policy,
  ToastMessage,
  UserProfile,
} from '@/types'

interface AppState {
  isAuthenticated: boolean
  user: UserProfile
  policy: Policy
  policies: Policy[]
  beneficiaries: Beneficiary[]
  paymentMethod: PaymentMethod
  paymentHistory: PaymentRecord[]
  activity: ActivityItem[]
  toasts: ToastMessage[]
  jessicaHistory: JessicaMessage[]
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  addToast: (type: ToastMessage['type'], message: string) => void
  dismissToast: (id: string) => void
  addActivity: (item: Omit<ActivityItem, 'id' | 'timestamp'>) => void
  updateBeneficiaries: (beneficiaries: Beneficiary[]) => void
  updatePaymentMethod: (method: Partial<PaymentMethod>) => void
  toggleAutopay: (enabled: boolean) => void
  addPayment: (record: PaymentRecord) => void
  cancelPolicy: () => void
  addJessicaMessage: (message: JessicaMessage) => void
  updateProfile: (profile: Partial<UserProfile>) => void
  addPolicy: (policy: Policy) => void
}

const AppContext = createContext<AppState | null>(null)

let toastId = 0
let activityId = 100

export function AppProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState<UserProfile>(DEMO_USER)
  const [policies, setPolicies] = useState<Policy[]>([DEMO_POLICY])
  const policy = policies.find((p) => p.policyNumber === 'POL-1001') ?? policies[0]
  const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>(DEMO_BENEFICIARIES)
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(DEMO_PAYMENT_METHOD)
  const [paymentHistory, setPaymentHistory] = useState<PaymentRecord[]>(DEMO_PAYMENT_HISTORY)
  const [activity, setActivity] = useState<ActivityItem[]>(INITIAL_ACTIVITY)
  const [toasts, setToasts] = useState<ToastMessage[]>([])
  const [jessicaHistory, setJessicaHistory] = useState<JessicaMessage[]>([
    {
      id: 'j0',
      role: 'assistant',
      content: "Hi John, I'm Jessica, your 24/7 Lifecor representative. How can I help you today?",
      timestamp: new Date().toISOString(),
    },
  ])

  const addToast = useCallback((type: ToastMessage['type'], message: string) => {
    const id = `toast-${++toastId}`
    setToasts((prev) => [...prev, { id, type, message }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 4000)
  }, [])

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const addActivity = useCallback((item: Omit<ActivityItem, 'id' | 'timestamp'>) => {
    setActivity((prev) => [
      {
        ...item,
        id: `act-${++activityId}`,
        timestamp: new Date().toISOString(),
      },
      ...prev,
    ])
  }, [])

  const login = useCallback(async (_email: string, _password: string) => {
    await new Promise((r) => setTimeout(r, 800))
    setIsAuthenticated(true)
    return true
  }, [])

  const logout = useCallback(() => {
    setIsAuthenticated(false)
  }, [])

  const updateBeneficiaries = useCallback(
    (next: Beneficiary[]) => {
      setBeneficiaries(next)
      addActivity({
        type: 'beneficiary',
        title: 'Beneficiaries updated',
        description: next.map((b) => `${b.name} (${b.allocation}%)`).join(', '),
        confirmationId: `BEN-${Date.now().toString().slice(-4)}`,
      })
    },
    [addActivity],
  )

  const updatePaymentMethod = useCallback(
    (method: Partial<PaymentMethod>) => {
      setPaymentMethod((prev) => ({ ...prev, ...method }))
      addActivity({
        type: 'payment',
        title: 'Payment method updated',
        description: `${method.brand ?? paymentMethod.brand} ending ${method.last4 ?? paymentMethod.last4}`,
        confirmationId: `PMT-${Date.now().toString().slice(-4)}`,
      })
    },
    [addActivity, paymentMethod],
  )

  const toggleAutopay = useCallback(
    (enabled: boolean) => {
      setPaymentMethod((prev) => ({ ...prev, autopay: enabled }))
      addActivity({
        type: 'payment',
        title: enabled ? 'Autopay enabled' : 'Autopay disabled',
        description: enabled
          ? 'Monthly premium will be charged automatically'
          : 'You will need to pay manually each month',
        confirmationId: `AP-${Date.now().toString().slice(-4)}`,
      })
    },
    [addActivity],
  )

  const addPayment = useCallback(
    (record: PaymentRecord) => {
      setPaymentHistory((prev) => [record, ...prev])
      addActivity({
        type: 'payment',
        title: 'Payment processed',
        description: `${formatCurrency(record.amount)} paid via ${record.method}`,
        confirmationId: `PAY-${Date.now().toString().slice(-4)}`,
      })
    },
    [addActivity],
  )

  const cancelPolicy = useCallback(() => {
    setPolicies((prev) =>
      prev.map((p) =>
        p.policyNumber === 'POL-1001' ? { ...p, status: 'Cancelled' as const } : p,
      ),
    )
    addActivity({
      type: 'policy',
      title: 'Policy cancelled',
      description: 'POL-1001 has been cancelled',
      confirmationId: 'POL-1001',
    })
  }, [addActivity])

  const addJessicaMessage = useCallback((message: JessicaMessage) => {
    setJessicaHistory((prev) => [...prev, message])
  }, [])

  const updateProfile = useCallback(
    (profile: Partial<UserProfile>) => {
      setUser((prev) => ({ ...prev, ...profile }))
      addActivity({
        type: 'profile',
        title: 'Profile updated',
        description: 'Your personal information has been saved',
        confirmationId: `PRF-${Date.now().toString().slice(-4)}`,
      })
    },
    [addActivity],
  )

  const addPolicy = useCallback(
    (newPolicy: Policy) => {
      setPolicies((prev) => [...prev, newPolicy])
      addActivity({
        type: 'coverage',
        title: 'New coverage added',
        description: `${newPolicy.policyNumber}: ${formatCurrency(newPolicy.faceAmount)} ${newPolicy.product}`,
        confirmationId: newPolicy.policyNumber,
      })
    },
    [addActivity],
  )

  const value = useMemo(
    () => ({
      isAuthenticated,
      user,
      policy,
      policies,
      beneficiaries,
      paymentMethod,
      paymentHistory,
      activity,
      toasts,
      jessicaHistory,
      login,
      logout,
      addToast,
      dismissToast,
      addActivity,
      updateBeneficiaries,
      updatePaymentMethod,
      toggleAutopay,
      addPayment,
      cancelPolicy,
      addJessicaMessage,
      updateProfile,
      addPolicy,
    }),
    [
      isAuthenticated,
      user,
      policy,
      policies,
      beneficiaries,
      paymentMethod,
      paymentHistory,
      activity,
      toasts,
      jessicaHistory,
      login,
      logout,
      addToast,
      dismissToast,
      addActivity,
      updateBeneficiaries,
      updatePaymentMethod,
      toggleAutopay,
      addPayment,
      cancelPolicy,
      addJessicaMessage,
      updateProfile,
      addPolicy,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount)
}
