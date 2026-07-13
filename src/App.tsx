import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { ProtectedRoute } from '@/components/layout/ProtectedRoute'
import { ToastContainer } from '@/components/ui/Toast'
import { AppProvider } from '@/context/AppContext'
import { AccountPage } from '@/pages/Account'
import { AddCoveragePage } from '@/pages/AddCoverage'
import { BeneficiariesPage } from '@/pages/Beneficiaries'
import { ClaimsPage } from '@/pages/Claims'
import { DocumentsPage } from '@/pages/Documents'
import { HomePage } from '@/pages/Home'
import { LoginPage } from '@/pages/Login'
import { PaymentsPage } from '@/pages/Payments'
import { PolicyPage } from '@/pages/Policy'
import { ProductsPage } from '@/pages/Products'
import { SupportPage } from '@/pages/Support'

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route
            element={
              <ProtectedRoute>
                <AppLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/" element={<HomePage />} />
            <Route path="/policy" element={<PolicyPage />} />
            <Route path="/payments" element={<PaymentsPage />} />
            <Route path="/beneficiaries" element={<BeneficiariesPage />} />
            <Route path="/documents" element={<DocumentsPage />} />
            <Route path="/claims" element={<ClaimsPage />} />
            <Route path="/support" element={<SupportPage />} />
            <Route path="/account" element={<AccountPage />} />
            <Route path="/add-coverage" element={<AddCoveragePage />} />
            <Route path="/products" element={<ProductsPage />} />
            {/* Redirects from superseded routes */}
            <Route path="/coverage" element={<Navigate to="/policy" replace />} />
            <Route path="/jessica" element={<Navigate to="/support" replace />} />
            <Route path="/profile" element={<Navigate to="/account" replace />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ToastContainer />
      </BrowserRouter>
    </AppProvider>
  )
}
