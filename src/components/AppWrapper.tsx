
import { AuthProvider } from '@/context/useAuthContext'
import { LayoutProvider } from '@/context/useLayoutContext'
import { NotificationProvider } from '@/context/useNotificationContext'
import type { ChildrenType } from '@/types'
import { CookiesProvider } from 'react-cookie'

const AppWrapper = ({ children }: ChildrenType) => {
  return (
    <CookiesProvider defaultSetOptions={{ path: '/' }}>
      <AuthProvider>
        <LayoutProvider>
          <NotificationProvider>{children}</NotificationProvider>
        </LayoutProvider>
      </AuthProvider>
    </CookiesProvider>
  )
}

export default AppWrapper
