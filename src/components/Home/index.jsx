import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import AnimatedLetters from '../AnimatedLetters'
import ApiExplorer from '../ApiExplorer'
import cvEs from '../../assets/CV_Christian_Arias_ES.pdf'
import cvEn from '../../assets/CV_Christian_Arias_EN.pdf'
import { sectionId, sectionPath } from '../../i18n/routes'
import { useLang } from '../../i18n/useLang'
import './index.scss'

const nameArray = 'Christian Arias'.split('')
const roleArray = 'software engineer.'.split('')
const stack = ['.NET', 'ASP.NET Core', 'SQL Server', 'PostgreSQL', 'React', 'TypeScript', 'Docker']

const cvFiles = { es: cvEs, en: cvEn }

const Home = () => {
    const { lang, t: { home } } = useLang()

    const [letterClass, setLetterClass] = useState('text-animate')

    useEffect(() => {
        const timer = setTimeout(() => {
            setLetterClass('text-animate-hover')
        }, 3500)
        return () => clearTimeout(timer)
    }, [])

    return (
        <section id={sectionId(lang, 'home')} className='hero'>
            <div className='hero-inner'>
                <div className='hero-text'>
                    <p className='hero-kicker'>{home.kicker}</p>
                    <h1>
                        <span className='hero-greeting'>{home.greeting}</span>
                        <span className='hero-name'>
                            <AnimatedLetters letterClass={letterClass} strArray={nameArray} idx={1} />
                        </span>
                        <span className='hero-role'>
                            <AnimatedLetters letterClass={letterClass} strArray={roleArray} idx={16} />
                        </span>
                    </h1>
                    <p className='hero-subtitle'>Backend & Full Stack Developer · .NET · React</p>
                    <div className='hero-actions'>
                        <Link className='btn btn-primary' to={sectionPath(lang, 'projects')}>{home.projects}</Link>
                        <a className='btn btn-outline' href={cvFiles[lang]} download={`CV_Christian_Arias_${lang.toUpperCase()}.pdf`}>{home.cv}</a>
                    </div>
                </div>
                <ApiExplorer />
            </div>
            <ul className='hero-stack'>
                {stack.map((item) => (
                    <li key={item} className='tag'>{item}</li>
                ))}
            </ul>
        </section>
    )
}

export default Home
