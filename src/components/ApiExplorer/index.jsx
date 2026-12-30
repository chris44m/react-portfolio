import { useCallback, useEffect, useRef, useState } from 'react'
import { resolveRequest } from '../../data/api'
import { jsonLines } from '../Home/terminalCommands'
import { attacks, buildCurl, buildUrl, endpoints } from './requests'
import ResponseView from './ResponseView'
import './index.scss'

const views = [
    { id: 'vista', label: 'Vista' },
    { id: 'json', label: 'JSON' },
    { id: 'curl', label: 'cURL' },
]

const initialRequest = { method: 'GET', path: endpoints[0].path }

const resolveLocally = (request) => {
    const url = new URL(buildUrl(request), window.location.origin)
    return resolveRequest(request.method, url.pathname.replace('/api/', ''), url.searchParams)
}

const send = async (request, signal) => {
    const start = performance.now()
    try {
        const res = await fetch(buildUrl(request), { method: request.method, signal })
        const body = await res.json()
        return { request, status: res.status, body, ms: Math.max(1, Math.round(performance.now() - start)) }
    } catch (error) {
        if (error.name === 'AbortError') throw error
        return { request, ...resolveLocally(request), local: true }
    }
}

const ApiExplorer = () => {
    const [request, setRequest] = useState(initialRequest)
    const [response, setResponse] = useState(null)
    const [view, setView] = useState('vista')
    const controller = useRef(null)
    const bodyRef = useRef(null)

    const run = useCallback((next) => {
        controller.current?.abort()
        const current = new AbortController()
        controller.current = current
        setRequest(next)
        send(next, current.signal)
            .then((result) => {
                setResponse(result)
                bodyRef.current?.scrollTo(0, 0)
            })
            .catch(() => {})
    }, [])

    useEffect(() => {
        run(initialRequest)
        return () => controller.current?.abort()
    }, [run])

    const loading = response?.request !== request
    const endpoint = endpoints.find(({ path }) => path === request.path)
    const isAttack = attacks.includes(request)
    const ok = response && response.status < 400

    const attack = (item) => {
        setView('vista')
        run(item)
    }

    return (
        <div className='api' role='region' aria-label='Explorador de la API de Christian Arias'>
            <div className='api-bar'>
                <strong>API · Christian Arias</strong>
                <span>{response?.local ? 'datos locales' : 'respuestas reales'}</span>
            </div>

            <ul className='api-endpoints'>
                {endpoints.map(({ id, path, description }) => (
                    <li key={id}>
                        <button
                            type='button'
                            aria-pressed={!isAttack && request.path === path}
                            onClick={() => run({ method: 'GET', path })}
                        >
                            <b>GET</b>
                            <code>{path.replace('/api', '')}</code>
                            <span>{description}</span>
                        </button>
                    </li>
                ))}
            </ul>

            <div className='api-options'>
                <p>{isAttack || !endpoint ? 'Así responde ante un intento de romperla' : endpoint.optionsLabel}</p>
                {!isAttack && endpoint?.options.length > 0 && (
                    <div className='api-chips'>
                        {endpoint.options.map(({ label, query }) => (
                            <button
                                key={query}
                                type='button'
                                aria-pressed={request.query === query}
                                onClick={() => run({ method: 'GET', path: endpoint.path, query })}
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            <div className='api-request'>
                <code>{request.method} {request.path}{request.query && `?${request.query}`}</code>
            </div>

            <div className='api-meta'>
                <p role='status'>
                    {response && !response.local && (
                        <><span className={ok ? 'ok' : 'fail'}>{response.status}</span> · {response.ms} ms</>
                    )}
                    {response?.local && 'sin conexión'}
                </p>
                <div className='api-views' role='group' aria-label='Formato de la respuesta'>
                    {views.map(({ id, label }) => (
                        <button key={id} type='button' aria-pressed={view === id} onClick={() => setView(id)}>{label}</button>
                    ))}
                </div>
            </div>

            <div className={loading ? 'api-body loading' : 'api-body'} ref={bodyRef} tabIndex={0} aria-live='polite' aria-label='Respuesta'>
                {response && view === 'vista' && <ResponseView {...response} />}
                {response && view === 'json' && (
                    <pre>
                        {jsonLines(response.body).map((line, index) => (
                            <span className='api-line' key={index}>
                                {line.map(({ text, type }, i) => <span key={i} className={type}>{text}</span>)}
                            </span>
                        ))}
                    </pre>
                )}
                {response && view === 'curl' && <pre>{buildCurl(response.request, window.location.origin)}</pre>}
            </div>

            <div className='api-attacks'>
                <p>¿Puedes romperla?</p>
                <div className='api-chips'>
                    {attacks.map((item) => (
                        <button key={item.label} type='button' aria-pressed={request === item} onClick={() => attack(item)}>
                            {item.label}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default ApiExplorer
