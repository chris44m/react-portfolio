import './index.scss'
import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGithub } from '@fortawesome/free-brands-svg-icons'
import { faLock } from '@fortawesome/free-solid-svg-icons'
import { profiles } from '../../data/profile'
import { pagePath, sectionId } from '../../i18n/routes'
import { useLang } from '../../i18n/useLang'

const Projects = () => {
    const { lang, t: { projects } } = useLang()

    return (
        <section id={sectionId(lang, 'projects')} className='section projects'>
            <h2 className='section-title'><span>02.</span>{projects.title}</h2>
            <div className='projects-grid'>
                {profiles[lang].proyectos.map((project) => (
                    <article className='project-card' key={project.id}>
                        <span className='project-meta'>{project.tipo} · {project.periodo}</span>
                        <h3>{project.nombre}</h3>
                        <p>{project.descripcion}</p>
                        <p className='project-highlight'>{project.destacado}</p>
                        <ul className='project-tags'>
                            {project.stack.map((tag) => (
                                <li key={tag} className='tag'>{tag}</li>
                            ))}
                        </ul>
                        {project.caso && (
                            <Link className='btn btn-primary project-case' to={pagePath(lang, 'case')}>{projects.caseStudy}</Link>
                        )}
                        {project.repo ? (
                            <a className='project-link' href={project.repo} target='_blank' rel='noreferrer'>
                                <FontAwesomeIcon icon={faGithub} /> {projects.code}
                            </a>
                        ) : (
                            <span className='project-link private'>
                                <FontAwesomeIcon icon={faLock} /> {projects.private}
                            </span>
                        )}
                    </article>
                ))}
            </div>
        </section>
    )
}

export default Projects
