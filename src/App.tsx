import { Routes, Route, useLocation } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { ProtectedRoute } from './components/auth/ProtectedRoute'
import { LandingPage } from './pages/LandingPage'
import { Login } from './pages/auth/Login'
import { Register } from './pages/auth/Register'
import { Checkout } from './pages/Checkout'
import { Overview } from './pages/dashboard/Overview'
import { Sites } from './pages/dashboard/Sites'
import { Builder } from './pages/dashboard/Builder'
import { Templates } from './pages/dashboard/Templates'
import { Analytics } from './pages/dashboard/Analytics'
import { CRM } from './pages/dashboard/CRM'
import { Placeholder } from './pages/dashboard/Placeholder'
import { NotFound } from './pages/NotFound'

function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation()
  const isDashboard = pathname.startsWith('/dashboard')
  const isAuth = pathname === '/login' || pathname === '/register'
  return (
    <div className="min-h-screen">
      {!isDashboard && !isAuth && <Header />}
      {children}
      {!isDashboard && !isAuth && <Footer />}
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Overview />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/sites"
            element={
              <ProtectedRoute>
                <Sites />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/builder"
            element={
              <ProtectedRoute>
                <Builder />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/templates"
            element={
              <ProtectedRoute>
                <Templates />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/analytics"
            element={
              <ProtectedRoute>
                <Analytics />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/crm"
            element={
              <ProtectedRoute>
                <CRM />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/marketing"
            element={
              <ProtectedRoute>
                <Placeholder section="marketing" />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/store"
            element={
              <ProtectedRoute>
                <Placeholder section="store" />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/blog"
            element={
              <ProtectedRoute>
                <Placeholder section="blog" />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/settings"
            element={
              <ProtectedRoute>
                <Placeholder section="settings" />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/help"
            element={
              <ProtectedRoute>
                <Placeholder section="help" />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </AuthProvider>
  )
}
