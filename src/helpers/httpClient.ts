import axios, { type AxiosInstance, type AxiosRequestConfig } from 'axios'
import { Cookies } from 'react-cookie'

const cookies = new Cookies()

// Nombre de la cookie (usa el mismo que en tu AuthContext)
const AUTH_COOKIE_KEY = '_DELASUR_AUTH_KEY_'

// ✅ Crear instancia base
const httpClient: AxiosInstance = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Permite envío de cookies si el backend lo requiere
})

// ✅ Interceptor para añadir token en headers
httpClient.interceptors.request.use(
  (config) => {
    const session = cookies.get(AUTH_COOKIE_KEY)
    if (session?.token || session?.accessToken) {
      config.headers.Authorization = `Bearer ${session.token ?? session.accessToken}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// ✅ Interceptor de respuesta (manejo de errores global)
httpClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      cookies.remove(AUTH_COOKIE_KEY, { path: '/' })
      window.location.href = '/auth/sign-in'
    }
    return Promise.reject(error)
  }
)

// ✅ Helper simple con tipado
function HttpClient() {
  return {
    get: <T = unknown>(url: string, config?: AxiosRequestConfig) => httpClient.get<T>(url, config),
    post: <T = unknown>(url: string, data?: any, config?: AxiosRequestConfig) => httpClient.post<T>(url, data, config),
    put: <T = unknown>(url: string, data?: any, config?: AxiosRequestConfig) => httpClient.put<T>(url, data, config),
    patch: <T = unknown>(url: string, data?: any, config?: AxiosRequestConfig) => httpClient.patch<T>(url, data, config),
    delete: <T = unknown>(url: string, config?: AxiosRequestConfig) => httpClient.delete<T>(url, config),
  }
}

export default HttpClient()