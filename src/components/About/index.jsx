import { Link } from 'react-router-dom'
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
    return (
        <section id='sobre-mi' className='section about'>
            <h2 className='section-title'><span>01.</span>Sobre mí</h2>
            <div className='about-grid'>
                <div className='about-text'>
                    <p>
                        Soy ingeniero de software en Arequipa, especializado en backend con .NET, SQL Server y PostgreSQL. También construyo la interfaz con React cuando el proyecto lo necesita.
                    </p>
                    <p>
                        En WebControl Systems desarrollo y mantengo aplicaciones web, y participo en la migración de sistemas en ASP Clásico hacia .NET. Ahí optimizo consultas y procedimientos almacenados en SQL Server. Antes construí APIs e integraciones REST y SOAP en ALBIZIM, y un sistema de reservas en Santa Ursula.
                    </p>
                    <p>
                        Como freelance diseñé y desarrollé por mi cuenta un sistema para restaurantes que hoy se usa todos los días (<Link to='/proyectos/restaurantes'>ver el caso de estudio</Link>). También automaticé la atención al cliente de un hotel con n8n.
                    </p>
                    <p>
                        Me gusta entender un sistema complejo antes de tocarlo, y que los datos cuadren. Uso herramientas de IA como Claude Code y OpenCode, y reviso y valido el código que generan. Actualmente estoy terminando el curso AWS Cloud Practitioner.
                    </p>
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
