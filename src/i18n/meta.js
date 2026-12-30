import { languages, pagePath } from './routes.js'

const name = 'Christian Arias'

const common = {
    es: {
        locale: 'es_PE',
        image: '/og-image.png',
        imageAlt: 'Christian Arias, software engineer. Backend y full stack con .NET y React.',
        noscript: 'Activa JavaScript para ver este sitio.',
    },
    en: {
        locale: 'en_US',
        image: '/og-image-en.png',
        imageAlt: 'Christian Arias, software engineer. Backend and full stack with .NET and React.',
        noscript: 'Enable JavaScript to view this site.',
    },
}

const texts = {
    es: {
        home: {
            title: `${name} | Software Engineer`,
            description: 'Christian Arias, Software Engineer en Arequipa, Perú. Desarrollador backend y full stack con .NET, ASP.NET Core, SQL Server, PostgreSQL y React.',
        },
        case: {
            title: `Sistema de Gestión para Restaurantes · ${name}`,
            description: 'Caso de estudio: arquitectura, cobros concurrentes y decisiones técnicas de un sistema para restaurantes en uso diario.',
        },
        cv: {
            title: `CV · ${name}`,
            description: 'Currículum de Christian Arias, desarrollador backend y full stack con .NET, SQL Server y React.',
        },
    },
    en: {
        home: {
            title: `${name} | Software Engineer`,
            description: 'Christian Arias, Software Engineer in Arequipa, Peru. Backend and full stack developer working with .NET, ASP.NET Core, SQL Server, PostgreSQL and React.',
        },
        case: {
            title: `Restaurant Management System · ${name}`,
            description: 'Case study: the architecture, concurrent payments and technical decisions behind a restaurant system in daily use.',
        },
        cv: {
            title: `Resume · ${name}`,
            description: 'Resume of Christian Arias, backend and full stack developer working with .NET, SQL Server and React.',
        },
    },
}

export const pages = ['home', 'case', 'cv']

export const getMeta = (lang, page) => ({ lang, page, path: pagePath(lang, page), ...common[lang], ...texts[lang][page] })

export const allMeta = languages.flatMap((lang) => pages.map((page) => getMeta(lang, page)))
