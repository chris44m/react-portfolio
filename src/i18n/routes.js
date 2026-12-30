export const languages = ['es', 'en']

const routes = {
    es: {
        home: '/',
        case: '/proyectos/restaurantes',
        cv: '/cv',
        sections: { home: 'inicio', about: 'sobre-mi', projects: 'proyectos', contact: 'contacto' },
    },
    en: {
        home: '/en',
        case: '/en/projects/restaurants',
        cv: '/en/cv',
        sections: { home: 'home', about: 'about', projects: 'projects', contact: 'contact' },
    },
}

export const getLang = (pathname) => (/^\/en(\/|$)/.test(pathname) ? 'en' : 'es')

export const pagePath = (lang, page) => routes[lang][page]

export const sectionId = (lang, section) => routes[lang].sections[section]

export const sectionPath = (lang, section) => `${routes[lang].home}#${sectionId(lang, section)}`

export const getPage = (pathname) => {
    const path = pathname.replace(/(.)\/+$/, '$1')
    const { home, case: caseStudy, cv } = routes[getLang(pathname)]
    return { [home]: 'home', [caseStudy]: 'case', [cv]: 'cv' }[path] ?? 'home'
}
