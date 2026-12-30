export const endpoints = [
    {
        id: 'christian',
        path: '/api/christian',
        description: 'quién soy',
        optionsLabel: '¿Quién me visita?',
        options: [
            { label: 'Reclutador', query: 'para=reclutador' },
            { label: 'Líder técnico', query: 'para=lider-tecnico' },
            { label: 'Desarrollador', query: 'para=desarrollador' },
            { label: 'Cliente', query: 'para=cliente' },
        ],
    },
    {
        id: 'experiencia',
        path: '/api/experiencia',
        description: 'dónde trabajé',
        optionsLabel: 'De la más reciente a la más antigua',
        options: [],
    },
    {
        id: 'proyectos',
        path: '/api/proyectos',
        description: 'qué construí',
        optionsLabel: 'Filtrar por tecnología',
        options: [
            { label: 'React', query: 'stack=react' },
            { label: 'PostgreSQL', query: 'stack=postgresql' },
            { label: 'Blazor', query: 'stack=blazor' },
        ],
    },
]

export const attacks = [
    { label: 'Borrar mi experiencia', method: 'DELETE', path: '/api/experiencia' },
    { label: 'Inyectar SQL', method: 'GET', path: '/api/proyectos', query: "stack=' OR 1=1--" },
    { label: 'Pedir mi sueldo', method: 'GET', path: '/api/sueldo' },
]

export const buildUrl = ({ path, query }) => {
    if (!query) return path
    const [name, value] = [query.slice(0, query.indexOf('=')), query.slice(query.indexOf('=') + 1)]
    return `${path}?${new URLSearchParams({ [name]: value })}`
}

export const buildCurl = (request, origin) =>
    `curl ${request.method === 'GET' ? '' : `-X ${request.method} `}"${origin}${buildUrl(request)}"`

const months = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']

export const formatMonth = (value) => {
    if (!value) return 'hoy'
    const [year, month] = value.split('-')
    return `${months[Number(month) - 1]} ${year}`
}
