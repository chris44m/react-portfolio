import { apiProfile } from './profile.js'
import { perspectives } from './perspectives.js'

const allowed = 'GET, OPTIONS'
const cache = 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400'
const validStack = /^[\p{L}\d .#+/-]{1,30}$/u

const methodErrors = {
    experiencia: 'La experiencia no se borra, se acumula. Usa GET.',
}

const resources = {
    christian: (params) => {
        if (!params.has('para')) return { status: 200, body: apiProfile }
        const para = params.get('para').toLowerCase()
        if (!Object.hasOwn(perspectives, para)) {
            return { status: 400, body: { error: 'Perspectiva no válida.', opciones: Object.keys(perspectives) } }
        }
        return { status: 200, body: { para, ...perspectives[para] } }
    },
    experiencia: () => ({
        status: 200,
        body: { total: apiProfile.experiencia.length, experiencia: apiProfile.experiencia },
    }),
    proyectos: (params) => {
        const all = apiProfile.proyectos
        if (!params.has('stack')) return { status: 200, body: { total: all.length, proyectos: all } }
        const stack = params.get('stack').trim()
        if (!validStack.test(stack)) {
            return { status: 400, body: { error: 'Buen intento. El filtro solo acepta nombres de tecnologías.', ejemplo: '/api/proyectos?stack=react' } }
        }
        const found = all.filter((project) => project.stack.some((item) => item.toLowerCase().includes(stack.toLowerCase())))
        return { status: 200, body: { filtro: stack, total: found.length, proyectos: found } }
    },
}

const notFound = (resource) => ({
    status: 404,
    body: {
        error: resource === 'sueldo' ? 'Eso se conversa en la entrevista.' : 'Ruta no encontrada.',
        rutas: Object.keys(resources).map((name) => `/api/${name}`),
    },
})

export const resolveRequest = (method, resource, params) => {
    if (!Object.hasOwn(resources, resource)) return notFound(resource)
    if (method !== 'GET') return { status: 405, body: { error: methodErrors[resource] ?? 'Método no permitido. Usa GET.' } }
    return resources[resource](params)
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
