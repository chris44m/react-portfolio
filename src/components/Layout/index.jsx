import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import LanguageNotice from '../LanguageNotice';
import Navbar from '../Navbar';
import { getMeta } from '../../i18n/meta';
import { getLang, getPage } from '../../i18n/routes';
import './index.scss';

const Layout = () => {
    const { pathname } = useLocation()

    useEffect(() => {
        const lang = getLang(pathname)
        const { title, description } = getMeta(lang, getPage(pathname))
        document.documentElement.lang = lang
        document.title = title
        document.querySelector('meta[name="description"]').content = description
    }, [pathname])

    return (
        <>
            <Navbar />
            <main className='main'>
                <Outlet />
            </main>
            <LanguageNotice />
        </>
    )
}

export default Layout
