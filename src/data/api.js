import { languages } from '../i18n/routes.js'
import { apiProfiles } from './profile.js'
import { perspectives } from './perspectives.js'

const allowed = 'GET, OPTIONS'
const cache = 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400'
const validStack = /^[\p{L}\d .#+/-]{1,30}$/u

const messages = {
    es: {
        perspective: 'Perspectiva no válida.',
        stack: 'Buen intento. El filtro solo acepta nombres de tecnologías.',
        salary: 'Eso se conversa en la entrevista.',
        notFound: 'Ruta no encontrada.',
        method: 'Método no permitido. Usa GET.',
        methods: { experiencia: 'La experiencia no se borra, se acumula. Usa GET.' },
    },
    en: {
        perspective: 'Invalid perspective.',
        stack: 'Nice try. The filter only accepts technology names.',
        salary: "Let's talk about that in the interview.",
        notFound: 'Route not found.',
        method: 'Method not allowed. Use GET.',
        methods: { experiencia: "Experience can't be deleted, it only adds up. Use GET." },
    },
}

const resources = {
    christian: (params, lang) => {
        if (!params.has('para')) return { status: 200, body: apiProfiles[lang] }
        const para = params.get('para').toLowerCase()
        if (!Object.hasOwn(perspectives[lang], para)) {
            return { status: 400, body: { error: messages[lang].perspective, opciones: Object.keys(perspectives[lang]) } }
        }
        return { status: 200, body: { para, ...perspectives[lang][para] } }
    },
    experiencia: (params, lang) => {
        const { experiencia } = apiProfiles[lang]
        return { status: 200, body: { total: experiencia.length, experiencia } }
    },
    proyectos: (params, lang) => {
        const all = apiProfiles[lang].proyectos
        if (!params.has('stack')) return { status: 200, body: { total: all.length, proyectos: all } }
        const stack = params.get('stack').trim()
        if (!validStack.test(stack)) {
            return { status: 400, body: { error: messages[lang].stack, ejemplo: '/api/proyectos?stack=react' } }
        }
        const found = all.filter((project) => project.stack.some((item) => item.toLowerCase().includes(stack.toLowerCase())))
        return { status: 200, body: { filtro: stack, total: found.length, proyectos: found } }
    },
}

const notFound = (resource, lang) => ({
    status: 404,
    body: {
        error: resource === 'sueldo' ? messages[lang].salary : messages[lang].notFound,
        rutas: Object.keys(resources).map((name) => `/api/${name}`),
    },
})

export const resolveRequest = (method, resource, params) => {
    const requested = (params.get('lang') ?? 'es').toLowerCase()
    const supported = languages.includes(requested)
    const lang = supported ? requested : 'es'

    if (!Object.hasOwn(resources, resource)) return notFound(resource, lang)
    if (method !== 'GET') return { status: 405, body: { error: messages[lang].methods[resource] ?? messages[lang].method } }
    if (!supported) return { status: 400, body: { error: 'Idioma no válido. / Invalid language.', opciones: languages } }
    return resources[resource](params, lang)
}

export const createHandler = (resource) => (req, res) => {
    const { pathname, searchParams } = new URL(req.url, 'http://localhost')

    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Methods', allowed)

    if (req.method === 'OPTIONS') {
        res.statusCode = 204
        res.end()
        return
    }

    const name = resource ?? pathname.replace(/^\/(api\/)?/, '').replace(/\/$/, '')
    const { status, body } = resolveRequest(req.method, name, searchParams)
    res.statusCode = status
    res.setHeader('Content-Type', 'application/json; charset=utf-8')
    if (status === 200) res.setHeader('Cache-Control', cache)
    if (status === 405) res.setHeader('Allow', allowed)
    res.end(JSON.stringify(body, null, 2))
}
