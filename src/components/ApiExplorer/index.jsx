import { useCallback, useEffect, useRef, useState } from 'react'
import { resolveRequest } from '../../data/api'
import { jsonLines } from '../Home/terminalCommands'
import { useLang } from '../../i18n/useLang'
import { attacks, buildCurl, buildUrl, describeRequest, endpoints } from './requests'
import ResponseView from './ResponseView'
import './index.scss'

const views = ['vista', 'json', 'curl']

const initialRequest = { method: 'GET', path: endpoints[0].path }

const resolveLocally = (request, lang) => {
    const url = new URL(buildUrl(request, lang), window.location.origin)
    return resolveRequest(request.method, url.pathname.replace('/api/', ''), url.searchParams)
}

const send = async (request, lang, signal) => {
    const start = performance.now()
    try {
        const res = await fetch(buildUrl(request, lang), { method: request.method, signal })
        const body = await res.json()
        return { request, status: res.status, body, ms: Math.max(1, Math.round(performance.now() - start)) }
    } catch (error) {
        if (error.name === 'AbortError') throw error
        return { request, ...resolveLocally(request, lang), local: true }
    }
}

const ApiExplorer = () => {
    const { lang, t: { explorer: t } } = useLang()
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
        send(next, lang, current.signal)
            .then((result) => {
                setResponse(result)
                bodyRef.current?.scrollTo(0, 0)
            })
            .catch(() => {})
    }, [lang])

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
        <div className='api' role='region' aria-label={t.region}>
            <div className='api-bar'>
                <strong>API · Christian Arias</strong>
                <span>{response?.local ? t.local : t.live}</span>
            </div>

            <ul className='api-endpoints'>
                {endpoints.map(({ id, path }) => (
                    <li key={id}>
                        <button
                            type='button'
                            aria-pressed={!isAttack && request.path === path}
                            onClick={() => run({ method: 'GET', path })}
                        >
                            <b>GET</b>
                            <code>{path.replace('/api', '')}</code>
                            <span>{t.endpoints[id].description}</span>
                        </button>
                    </li>
                ))}
            </ul>

            <div className='api-options'>
                <p>{isAttack || !endpoint ? t.attackNotice : t.endpoints[endpoint.id].options}</p>
                {!isAttack && endpoint?.options.length > 0 && (
                    <div className='api-chips'>
                        {endpoint.options.map(({ id, label, query }) => (
                            <button
                                key={query}
                                type='button'
                                aria-pressed={request.query === query}
                                onClick={() => run({ method: 'GET', path: endpoint.path, query })}
                            >
                                {label ?? t.options[id]}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            <div className='api-request'>
                <code>{describeRequest(request, lang)}</code>
            </div>

            <div className='api-meta'>
                <p role='status'>
                    {response && !response.local && (
                        <><span className={ok ? 'ok' : 'fail'}>{response.status}</span> · {response.ms} ms</>
                    )}
                    {response?.local && t.offline}
                </p>
                <div className='api-views' role='group' aria-label={t.format}>
                    {views.map((id) => (
                        <button key={id} type='button' aria-pressed={view === id} onClick={() => setView(id)}>{t.views[id]}</button>
                    ))}
                </div>
            </div>

            <div className={loading ? 'api-body loading' : 'api-body'} ref={bodyRef} tabIndex={0} aria-live='polite' aria-label={t.response}>
                {response && view === 'vista' && <ResponseView {...response} t={t} />}
                {response && view === 'json' && (
                    <pre>
                        {jsonLines(response.body).map((line, index) => (
                            <span className='api-line' key={index}>
                                {line.map(({ text, type }, i) => <span key={i} className={type}>{text}</span>)}
                            </span>
                        ))}
                    </pre>
                )}
                {response && view === 'curl' && <pre>{buildCurl(response.request, lang, window.location.origin)}</pre>}
            </div>

            <div className='api-attacks'>
                <p>{t.attackTitle}</p>
                <div className='api-chips'>
                    {attacks.map((item) => (
                        <button key={item.id} type='button' aria-pressed={request === item} onClick={() => attack(item)}>
                            {t.attacks[item.id]}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default ApiExplorer
