import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGithub, faLinkedin, faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { faEnvelope, faLocationDot } from '@fortawesome/free-solid-svg-icons'
import { profile } from '../../data/profile'
import { sectionId } from '../../i18n/routes'
import { useLang } from '../../i18n/useLang'
import './index.scss'

const { email, linkedin, github, whatsapp } = profile.contacto

const links = [
    { icon: faEnvelope, label: email, href: `mailto:${email}` },
    { icon: faLinkedin, label: 'LinkedIn', href: linkedin },
    { icon: faGithub, label: 'GitHub', href: github },
    { icon: faWhatsapp, label: 'WhatsApp', href: whatsapp },
]

const Contact = () => {
    const { lang, t: { contact } } = useLang()
    const form = useRef()
    const [status, setStatus] = useState('idle')

    const sendEmail = (e) => {
        e.preventDefault()
        setStatus('sending')
        emailjs
            .sendForm('service_ernqlbi', 'template_r6li941', form.current, 'FhARJLiEsvuGYdW52')
            .then(
                () => {
                    setStatus('sent')
                    form.current.reset()
                },
                () => setStatus('error')
            )
    }

    return (
        <section id={sectionId(lang, 'contact')} className='section contact'>
            <h2 className='section-title'><span>03.</span>{contact.title}</h2>
            <div className='contact-grid'>
                <form ref={form} onSubmit={sendEmail} className='contact-form'>
                    <div className='form-row'>
                        <label>
                            <span>{contact.name}</span>
                            <input type='text' name='name' required />
                        </label>
                        <label>
                            <span>{contact.email}</span>
                            <input type='email' name='email' required />
                        </label>
                    </div>
                    <label>
                        <span>{contact.subject}</span>
                        <input type='text' name='asunto' required />
                    </label>
                    <label>
                        <span>{contact.message}</span>
                        <textarea name='message' rows='6' required />
                    </label>
                    <div className='form-footer'>
                        <button type='submit' className='btn btn-primary' disabled={status === 'sending'}>
                            {contact.submit}
                        </button>
                        <p className={`form-status ${status}`} role='status'>
                            {contact.status[status] ?? ''}
                        </p>
                    </div>
                </form>

                <aside className='contact-info'>
                    <p>
                        {contact.intro}
                    </p>
                    <ul>
                        {links.map(({ icon, label, href }) => (
                            <li key={label}>
                                <a href={href} target={href.startsWith('mailto') ? undefined : '_blank'} rel='noreferrer'>
                                    <FontAwesomeIcon icon={icon} fixedWidth />
                                    {label}
                                </a>
                            </li>
                        ))}
                        <li className='contact-location'>
                            <FontAwesomeIcon icon={faLocationDot} fixedWidth />
                            {contact.location}
                        </li>
                    </ul>
                </aside>
            </div>
        </section>
    )
}

export default Contact
