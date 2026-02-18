
import { createContext, useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { ChildrenType } from '../types/component-props'
import { useCookies } from 'react-cookie';

export type AuthContextType = {
  token: string | undefined
  isAuthenticated: boolean
  saveSession: (session: string) => void
  removeSession: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function useAuthContext() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuthContext must be used within an AuthProvider')
  }
  return context
}

const authSessionKey = '_DELASUR_AUTH_KEY_'

export function AuthProvider({ children }: ChildrenType) {
  const navigate = useNavigate()

  const [cookies, setCookie, removeCookie] = useCookies([authSessionKey]);

  const getSession = (): string | undefined => {
    const fetchedCookie = cookies[authSessionKey]
    if (!fetchedCookie) return
    else return fetchedCookie
  }

  const [token, setToken] = useState<string | undefined>(getSession())

  const saveSession = (user: string) => {
    setCookie(authSessionKey, user)
    setToken(user)
  }

  const removeSession = () => {
    removeCookie(authSessionKey)
    setToken(undefined)
    navigate('/sign-in')
  }

  return (
    <AuthContext.Provider
      value={{
        token,
        isAuthenticated: !!cookies[authSessionKey],
        saveSession,
        removeSession,
      }}>
      {children}
    </AuthContext.Provider>
  )
}
