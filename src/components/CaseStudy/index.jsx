import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { profiles } from '../../data/profile'
import { restaurantCases } from '../../data/restaurantCase'
import { sectionPath } from '../../i18n/routes'
import { useLang } from '../../i18n/useLang'
import Architecture from './Architecture'
import ConcurrencyDemo from './ConcurrencyDemo'
import './index.scss'

const CaseStudy = () => {
    const { lang } = useLang()
    const project = profiles[lang].proyectos.find(({ caso }) => caso)
    const { titulo, resumen, datos, contexto, roles, arquitectura, cobro, decisiones, calidad, siguiente, pagina, demo } = restaurantCases[lang]

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'instant' })
    }, [])

    return (
        <article className='section case'>
            <header className='case-header'>
                <Link className='case-back' to={sectionPath(lang, 'projects')}>← {pagina.volver}</Link>
                <p className='case-kicker'>{pagina.etiqueta}</p>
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
                <h2 className='section-title'><span>01.</span>{pagina.contexto}</h2>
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
                <h2 className='section-title'><span>02.</span>{pagina.arquitectura}</h2>
                <p className='case-text'>{pagina.arquitecturaAyuda}</p>
                <Architecture nodes={arquitectura} linkLabels={pagina.enlaces} />
            </section>

            <section>
                <h2 className='section-title'><span>03.</span>{pagina.cobro}</h2>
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
                <h2 className='section-title'><span>04.</span>{pagina.demo}</h2>
                <p className='case-text'>{pagina.demoIntro}</p>
                <ConcurrencyDemo t={demo} />
            </section>

            <section>
                <h2 className='section-title'><span>05.</span>{pagina.decisiones}</h2>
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
                <h2 className='section-title'><span>06.</span>{pagina.calidad}</h2>
                <div className='case-grid'>
                    <div>
                        <h3>{pagina.calidadTitulo}</h3>
                        <ul>{calidad.map((item) => <li key={item}>{item}</li>)}</ul>
                    </div>
                    <div>
                        <h3>{pagina.siguienteTitulo}</h3>
                        <ul>{siguiente.map((item) => <li key={item}>{item}</li>)}</ul>
                    </div>
                </div>
            </section>

            <footer className='case-footer'>
                <Link className='btn btn-primary' to={sectionPath(lang, 'contact')}>{pagina.contacto}</Link>
                <Link className='btn btn-outline' to={sectionPath(lang, 'projects')}>{pagina.otros}</Link>
            </footer>
        </article>
    )
}

export default CaseStudy
