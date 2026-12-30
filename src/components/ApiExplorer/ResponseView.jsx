import { Link } from 'react-router-dom'
import { siteUrl } from '../../data/profile'
import { formatMonth } from './requests'

const Action = ({ texto, url }) =>
    url.startsWith(siteUrl) ? (
        <Link className='api-action' to={url.slice(siteUrl.length)}>{texto} →</Link>
    ) : (
        <a className='api-action' href={url} target='_blank' rel='noreferrer'>{texto} →</a>
    )

const ResponseView = ({ status, body }) => {
    if (body.error) {
        return (
            <div className='api-error'>
                <strong>{status}</strong>
                <p>{body.error}</p>
            </div>
        )
    }

    if (body.para) {
        return (
            <>
                <h2>{body.titular}</h2>
                <p>{body.resumen}</p>
                <ul className='api-points'>
                    {body.puntos.map((punto) => <li key={punto}>{punto}</li>)}
                </ul>
                <Action {...body.accion} />
            </>
        )
    }

    if (body.experiencia && !body.nombre) {
        return (
            <ul className='api-list'>
                {body.experiencia.map(({ empresa, cargo, desde, hasta }) => (
                    <li key={empresa}>
                        <h2>{empresa}</h2>
                        <p>{cargo}</p>
                        <small>{formatMonth(desde)} – {formatMonth(hasta)}</small>
                    </li>
                ))}
            </ul>
        )
    }

    if (body.proyectos && !body.nombre) {
        return (
            <ul className='api-list'>
                {body.proyectos.map(({ nombre, tipo, periodo, stack }) => (
                    <li key={nombre}>
                        <h2>{nombre}</h2>
                        <p>{tipo} · {periodo}</p>
                        <small>{stack.join(' · ')}</small>
                    </li>
                ))}
            </ul>
        )
    }

    return (
        <>
            <h2>{body.titulo}</h2>
            <p>{body.rol}</p>
            <ul className='api-points'>
                <li>{body.ubicacion}{body.disponible && <> · <span className='api-available'>Disponible</span></>}</li>
                <li>{body.stackPrincipal.join(', ')}</li>
                <li>{body.experiencia[0].cargo} en {body.experiencia[0].empresa}</li>
            </ul>
            <p>Elige arriba quién eres y te muestro lo que más te interesa.</p>
        </>
    )
}

export default ResponseView
