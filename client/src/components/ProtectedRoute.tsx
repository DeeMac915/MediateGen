import { Navigate } from "react-router-dom"
import { useAuth } from "@/contexts/AuthContext"

interface ProtectedRouteProps {
  children: React.ReactNode
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { user, loading } = useAuth()

  console.log('ProtectedRoute - User:', user, 'Loading:', loading)

  // Show loading state while auth is being checked
  if (loading === undefined || loading === true) {
    return (
      <div className="min-h-screen flex items-center justify-center warm-gradient">
        <div className="text-center space-y-4 glass p-8 rounded-2xl">
          <div className="text-6xl animate-pulse">🧘‍♀️</div>
          <div className="text-xl font-medium text-foreground">Meditation AI</div>
          <div className="text-muted-foreground">Preparing your mindfulness journey...</div>
          <div className="w-32 h-1 bg-primary/20 rounded-full mx-auto overflow-hidden">
            <div className="w-full h-full bg-primary rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    )
  }

  if (!user) {
    console.log('ProtectedRoute - No user found, redirecting to login')
    return <Navigate to="/login" replace />
  }

  console.log('ProtectedRoute - User authenticated, rendering children')
  return <>{children}</>
}