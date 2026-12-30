import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faXmark } from '@fortawesome/free-solid-svg-icons'
import { browserPrefersSpanish, hasChosenLanguage, rememberLanguageChoice } from '../../i18n/languageChoice'
import { getLang, getPage, pagePath } from '../../i18n/routes'
import './index.scss'

const LanguageNotice = () => {
    const { pathname } = useLocation()
    const [closed, setClosed] = useState(false)

    if (closed || getLang(pathname) !== 'es' || browserPrefersSpanish() || hasChosenLanguage()) return null

    const close = () => {
        rememberLanguageChoice()
        setClosed(true)
    }

    return (
        <aside className='language-notice' lang='en' aria-label='Language'>
            <Link to={pagePath('en', getPage(pathname))} hrefLang='en' onClick={close}>
                This site is also available in English →
            </Link>
            <button type='button' onClick={close} aria-label='Dismiss'>
                <FontAwesomeIcon icon={faXmark} />
            </button>
        </aside>
    )
}

export default LanguageNotice
