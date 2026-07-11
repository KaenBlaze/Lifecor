import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { ProtectedRoute } from '@/components/layout/ProtectedRoute'
import { ToastContainer } from '@/components/ui/Toast'
import { AppProvider } from '@/context/AppContext'
import { AddCoveragePage } from '@/pages/AddCoverage'
import { ApplicationsPage } from '@/pages/Applications'
import { BeneficiariesPage } from '@/pages/Beneficiaries'
import { HomePage } from '@/pages/Home'
import { JessicaPage } from '@/pages/Jessica'
import { LoginPage } from '@/pages/Login'
import { MyCoveragePage } from '@/pages/MyCoverage'
import { PaymentsPage } from '@/pages/Payments'
import { ProductsPage } from '@/pages/Products'
import { ProfilePage } from '@/pages/Profile'
import { QuotePage } from '@/pages/Quote'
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
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/quote" element={<QuotePage />} />
            <Route path="/applications" element={<ApplicationsPage />} />
            <Route path="/support" element={<SupportPage />} />
            <Route path="/coverage" element={<MyCoveragePage />} />
            <Route path="/beneficiaries" element={<BeneficiariesPage />} />
            <Route path="/payments" element={<PaymentsPage />} />
            <Route path="/add-coverage" element={<AddCoveragePage />} />
            <Route path="/jessica" element={<JessicaPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ToastContainer />
      </BrowserRouter>
    </AppProvider>
  )
}
