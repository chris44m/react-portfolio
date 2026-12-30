import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBars, faXmark } from '@fortawesome/free-solid-svg-icons'
import { getPage, pagePath, sectionId, sectionPath } from '../../i18n/routes'
import { rememberLanguageChoice } from '../../i18n/languageChoice'
import { useLang } from '../../i18n/useLang'
import './index.scss'

const sections = ['home', 'about', 'projects', 'contact']

const Navbar = () => {
    const { pathname } = useLocation()
    const { lang, t: { nav } } = useLang()
    const page = getPage(pathname)
    const otherLang = lang === 'es' ? 'en' : 'es'
    const [open, setOpen] = useState(false)
    const [active, setActive] = useState('home')

    useEffect(() => {
        if (page !== 'home') return
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) setActive(sections.find((section) => sectionId(lang, section) === entry.target.id))
            })
        }, { rootMargin: '-45% 0px -50% 0px' })
        sections.forEach((section) => {
            const element = document.getElementById(sectionId(lang, section))
            if (element) observer.observe(element)
        })
        return () => observer.disconnect()
    }, [lang, page])

    const close = () => setOpen(false)
    const switchLanguage = () => {
        rememberLanguageChoice()
        close()
    }
    const current = { home: active, case: 'projects' }[page]
    const switchPath = page === 'home' && active !== 'home' ? sectionPath(otherLang, active) : pagePath(otherLang, page)

    return (
        <header className='navbar'>
            <div className='navbar-inner'>
                <Link className='navbar-logo' to={sectionPath(lang, 'home')} onClick={close}>
                    &lt;christian.arias /&gt;
                </Link>

                <button
                    className='navbar-toggle'
                    onClick={() => setOpen(!open)}
                    aria-label={open ? nav.close : nav.open}
                    aria-expanded={open}
                >
                    <FontAwesomeIcon icon={open ? faXmark : faBars} />
                </button>

                <ul className={open ? 'navbar-links open' : 'navbar-links'}>
                    {sections.map((section) => (
                        <li key={section}>
                            <Link
                                to={sectionPath(lang, section)}
                                className={current === section ? 'active' : ''}
                                onClick={close}
                            >
                                {nav.sections[section]}
                            </Link>
                        </li>
                    ))}
                    <li>
                        <NavLink className='nav-cv' to={pagePath(lang, 'cv')} onClick={close}>CV</NavLink>
                    </li>
                    <li>
                        <Link className='nav-lang' to={switchPath} onClick={switchLanguage} aria-label={nav.switchLabel} hrefLang={otherLang}>
                            <span className={lang === 'es' ? 'current' : ''}>ES</span>
                            <i aria-hidden='true'>/</i>
                            <span className={lang === 'en' ? 'current' : ''}>EN</span>
                        </Link>
                    </li>
                </ul>
            </div>
        </header>
    )
}

export default Navbar
