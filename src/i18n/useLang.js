import { useLocation } from 'react-router-dom'
import { getLang } from './routes'
import { ui } from './ui'

export const useLang = () => {
    const lang = getLang(useLocation().pathname)
    return { lang, t: ui[lang] }
}
