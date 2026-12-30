const key = 'language-chosen'

export const hasChosenLanguage = () => {
    try {
        return localStorage.getItem(key) !== null
    } catch {
        return false
    }
}

export const rememberLanguageChoice = () => {
    try {
        localStorage.setItem(key, 'true')
    } catch {
        return
    }
}

export const browserPrefersSpanish = () => /^es\b/i.test(navigator.language)
