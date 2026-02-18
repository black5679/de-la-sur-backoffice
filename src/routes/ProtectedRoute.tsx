// src/routes/ProtectedRoute.tsx
import { Navigate } from 'react-router-dom'
import { useAuthContext } from '@/context/useAuthContext'
import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
}

export default function ProtectedRoute({ children }: Props) {
  const { isAuthenticated } = useAuthContext()

  if (!isAuthenticated) {
    return <Navigate to="/sign-in" replace />
  }

  return children
}

