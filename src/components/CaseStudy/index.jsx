import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { profile } from '../../data/profile'
import { restaurantCase } from '../../data/restaurantCase'
import Architecture from './Architecture'
import ConcurrencyDemo from './ConcurrencyDemo'
import './index.scss'

const project = profile.proyectos.find(({ caso }) => caso === '/proyectos/restaurantes')

const CaseStudy = () => {
    const { titulo, resumen, datos, contexto, roles, arquitectura, cobro, decisiones, calidad, siguiente } = restaurantCase

    useEffect(() => {
        const previous = document.title
        document.title = `${titulo} · ${profile.nombre}`
        window.scrollTo({ top: 0, behavior: 'instant' })
        return () => {
            document.title = previous
        }
    }, [titulo])

    return (
        <article className='section case'>
            <header className='case-header'>
                <Link className='case-back' to='/#proyectos'>← proyectos</Link>
                <p className='case-kicker'>caso de estudio</p>
                <h1>{titulo}</h1>
                <p className='case-summary'>{resumen}</p>
                <dl className='case-facts'>
                    {datos.map(({ etiqueta, valor }) => (
                        <div key={etiqueta}>
                            <dt>{etiqueta}</dt>
                            <dd>{valor}</dd>
                        </div>
                    ))}
                </dl>
                <ul className='case-tags'>
                    {project.stack.map((tag) => <li key={tag} className='tag'>{tag}</li>)}
                </ul>
            </header>

            <section>
                <h2 className='section-title'><span>01.</span>Contexto</h2>
                {contexto.map((texto) => <p className='case-text' key={texto}>{texto}</p>)}
                <ul className='case-grid roles'>
                    {roles.map(({ nombre, detalle }) => (
                        <li key={nombre}>
                            <h3>{nombre}</h3>
                            <p>{detalle}</p>
                        </li>
                    ))}
                </ul>
            </section>

            <section>
                <h2 className='section-title'><span>02.</span>Arquitectura</h2>
                <p className='case-text'>Toca cada pieza para ver qué hace.</p>
                <Architecture nodes={arquitectura} />
            </section>

            <section>
                <h2 className='section-title'><span>03.</span>El reto: cobrar una mesa</h2>
                <p className='case-text'>{cobro.intro}</p>
                <div className='case-grid'>
                    {cobro.fases.map(({ titulo: fase, nota, pasos }) => (
                        <div key={fase}>
                            <h3>{fase}</h3>
                            <p>{nota}</p>
                            <ol>
                                {pasos.map((paso) => <li key={paso}>{paso}</li>)}
                            </ol>
                        </div>
                    ))}
                </div>
            </section>

            <section>
                <h2 className='section-title'><span>04.</span>Pruébalo</h2>
                <p className='case-text'>¿Qué pasa si dos cobros llegan al mismo tiempo? Compara el resultado con y sin protección.</p>
                <ConcurrencyDemo />
            </section>

            <section>
                <h2 className='section-title'><span>05.</span>Decisiones</h2>
                <ul className='case-grid'>
                    {decisiones.map(({ titulo: decision, detalle }) => (
                        <li key={decision}>
                            <h3>{decision}</h3>
                            <p>{detalle}</p>
                        </li>
                    ))}
                </ul>
            </section>

            <section>
                <h2 className='section-title'><span>06.</span>Calidad y próximos pasos</h2>
                <div className='case-grid'>
                    <div>
                        <h3>Cómo lo cuido</h3>
                        <ul>{calidad.map((item) => <li key={item}>{item}</li>)}</ul>
                    </div>
                    <div>
                        <h3>Qué sigue</h3>
                        <ul>{siguiente.map((item) => <li key={item}>{item}</li>)}</ul>
                    </div>
                </div>
            </section>

            <footer className='case-footer'>
                <Link className='btn btn-primary' to='/#contacto'>Conversemos</Link>
                <Link className='btn btn-outline' to='/#proyectos'>Ver otros proyectos</Link>
            </footer>
        </article>
    )
}

export default CaseStudy
