import Loader from '@/components/Loader'
import {Fragment, useEffect, useState} from 'react'
import VerticalLayout from './VerticalLayout'
import { Outlet } from 'react-router'

const MainLayout = () => {

    const [hasMounted, setHasMounted] = useState(false)

    useEffect(() => {
        setHasMounted(true)
    }, [])

    if (!hasMounted) return <Loader height="100vh"/>

    return (
        <Fragment>
            <VerticalLayout> <Outlet/></VerticalLayout>
        </Fragment>
    )
}

export default MainLayout
