export const endpoints = [
    {
        id: 'christian',
        path: '/api/christian',
        options: [
            { id: 'reclutador', query: 'para=reclutador' },
            { id: 'lider-tecnico', query: 'para=lider-tecnico' },
            { id: 'desarrollador', query: 'para=desarrollador' },
            { id: 'cliente', query: 'para=cliente' },
        ],
    },
    {
        id: 'experiencia',
        path: '/api/experiencia',
        options: [],
    },
    {
        id: 'proyectos',
        path: '/api/proyectos',
        options: [
            { label: 'React', query: 'stack=react' },
            { label: 'PostgreSQL', query: 'stack=postgresql' },
            { label: 'Blazor', query: 'stack=blazor' },
        ],
    },
]

export const attacks = [
    { id: 'delete', method: 'DELETE', path: '/api/experiencia' },
    { id: 'injection', method: 'GET', path: '/api/proyectos', query: "stack=' OR 1=1--" },
    { id: 'salary', method: 'GET', path: '/api/sueldo' },
]

const languageQuery = (lang) => (lang === 'es' ? [] : [['lang', lang]])

const splitQuery = (query) => {
    const index = query.indexOf('=')
    return [query.slice(0, index), query.slice(index + 1)]
}

const queryPairs = ({ query }, lang) => [...(query ? [splitQuery(query)] : []), ...languageQuery(lang)]

export const describeRequest = (request, lang) => {
    const pairs = queryPairs(request, lang).map((pair) => pair.join('='))
    return `${request.method} ${request.path}${pairs.length ? `?${pairs.join('&')}` : ''}`
}

export const buildUrl = (request, lang) => {
    const pairs = queryPairs(request, lang)
    return pairs.length ? `${request.path}?${new URLSearchParams(pairs)}` : request.path
}

export const buildCurl = (request, lang, origin) =>
    `curl ${request.method === 'GET' ? '' : `-X ${request.method} `}"${origin}${buildUrl(request, lang)}"`

export const formatMonth = (value, { months, present }) => {
    if (!value) return present
    const [year, month] = value.split('-')
    return `${months[Number(month) - 1]} ${year}`
}
