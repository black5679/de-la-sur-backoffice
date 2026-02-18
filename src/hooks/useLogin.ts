import {yupResolver} from '@hookform/resolvers/yup'
import {useState} from 'react'
import {useForm} from 'react-hook-form'
import {useNavigate, useSearchParams} from 'react-router-dom'
import * as yup from 'yup'

import {useAuthContext} from '@/context/useAuthContext'
import { usersApi } from '@/helpers/api/users.api'

const useLogin = () => {
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    const {saveSession} = useAuthContext()
    const [searchParams] = useSearchParams()

    const loginFormSchema = yup.object({
        email: yup.string().email('Ingrese un correo válido.').required('Ingrese un correo válido.'),
        password: yup.string().required('Ingrese la contraseña'),
    })

    const {control, handleSubmit, setError} = useForm({
        resolver: yupResolver(loginFormSchema),
        defaultValues: {
            email: 'user@demo.com',
            password: '123456',
        }
    })

    type LoginFormFields = yup.InferType<typeof loginFormSchema>

    const redirectUser = () => {
        const redirectLink = searchParams.get('redirectTo')
        if (redirectLink) navigate(redirectLink)
        else navigate('/')
    }

    const login = handleSubmit(async (values: LoginFormFields) => {
        setLoading(true)
        try {
            const res = await usersApi.login(values)
            if (res.data) {
                saveSession(res.data)
                redirectUser()
            }
        } catch (e: any) {
            if (e.response?.data?.error) {
                setError('email', {type: "custom", message: e.response?.data?.error})
                setError('password', {type: "custom", message: e.response?.data?.error})
            }
        } finally {
            setLoading(false)
        }
    })

    return {loading, login, control}
}

export default useLogin