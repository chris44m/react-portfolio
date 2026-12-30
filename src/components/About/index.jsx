import { Link } from 'react-router-dom'
import { pagePath, sectionId } from '../../i18n/routes'
import { useLang } from '../../i18n/useLang'
import './index.scss'
import dotnetIcon from 'devicon/icons/dotnetcore/dotnetcore-original.svg'
import reactIcon from 'devicon/icons/react/react-original.svg'
import sqlServerIcon from 'devicon/icons/microsoftsqlserver/microsoftsqlserver-original.svg'
import postgresIcon from 'devicon/icons/postgresql/postgresql-original.svg'
import dockerIcon from 'devicon/icons/docker/docker-original.svg'
import gitIcon from 'devicon/icons/git/git-original.svg'

const faces = [
    { icon: dotnetIcon, name: '.NET' },
    { icon: reactIcon, name: 'React' },
    { icon: sqlServerIcon, name: 'SQL Server' },
    { icon: postgresIcon, name: 'PostgreSQL' },
    { icon: dockerIcon, name: 'Docker' },
    { icon: gitIcon, name: 'Git' },
]

const About = () => {
    const { lang, t: { about } } = useLang()

    return (
        <section id={sectionId(lang, 'about')} className='section about'>
            <h2 className='section-title'><span>01.</span>{about.title}</h2>
            <div className='about-grid'>
                <div className='about-text'>
                    <p>{about.intro}</p>
                    <p>{about.work}</p>
                    <p>
                        {about.freelance.before}
                        <Link to={pagePath(lang, 'case')}>{about.freelance.link}</Link>
                        {about.freelance.after}
                    </p>
                    <p>{about.approach}</p>
                </div>

                <div className='stage-cube-cont'>
                    <div className='cubespinner'>
                        {faces.map(({ icon, name }, index) => (
                            <div key={name} className={`face${index + 1}`}>
                                <img src={icon} alt={name} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About
