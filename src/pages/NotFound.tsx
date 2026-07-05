import { Link } from 'react-router-dom'
import { ArrowLeft, Home } from 'lucide-react'

export function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="text-center">
        <div className="font-display text-7xl font-extrabold text-gradient sm:text-9xl">404</div>
        <h1 className="h2 mt-4">Page not found</h1>
        <p className="lead mt-3 max-w-md">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Link to="/" className="btn-primary">
            <Home className="h-4 w-4" />
            Back home
          </Link>
          <button onClick={() => window.history.back()} className="btn-secondary">
            <ArrowLeft className="h-4 w-4" />
            Go back
          </button>
        </div>
      </div>
    </main>
  )
}
