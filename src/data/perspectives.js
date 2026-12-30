import { pagePath, sectionPath } from '../i18n/routes.js'
import { profile, siteUrl } from './profile.js'

const links = (lang) => ({
    cv: `${siteUrl}${pagePath(lang, 'cv')}`,
    caso: `${siteUrl}${pagePath(lang, 'case')}`,
    contacto: `${siteUrl}${sectionPath(lang, 'contact')}`,
})

const es = links('es')
const en = links('en')

export const perspectives = {
    es: {
        reclutador: {
            titular: 'Ingeniero de software backend y full stack',
            resumen: 'Trabajo en WebControl Systems desde diciembre de 2024. Antes fui desarrollador back-end en ALBIZIM y desarrollador web en Santa Ursula.',
            puntos: [
                'Especializado en .NET, SQL Server, PostgreSQL y React.',
                'Ingeniero de Computación y Sistemas, Universidad San Martín de Porres.',
                `${profile.ubicacion} · Inglés C1${profile.disponible ? ' · Disponible' : ''}.`,
            ],
            accion: { texto: 'Ver mi CV', url: es.cv },
        },
        'lider-tecnico': {
            titular: 'Datos que cuadran, también bajo concurrencia',
            resumen: 'Trabajo con sistemas modernos y heredados: participo en la migración de ASP Clásico a .NET y optimizo consultas y procedimientos almacenados en SQL Server.',
            puntos: [
                'Transacciones y actualizaciones atómicas para evitar condiciones de carrera.',
                'Integraciones REST y SOAP con sistemas externos.',
                'Arquitectura MVC, principios SOLID y pruebas automatizadas.',
            ],
            accion: { texto: 'Leer un caso de estudio', url: es.caso },
        },
        desarrollador: {
            titular: 'C#, SQL y React de punta a punta',
            resumen: 'Esto que estás usando es una API real: puedes llamarla desde tu terminal con el comando de la pestaña cURL.',
            puntos: [
                'Backend: ASP.NET Core, Entity Framework Core, JWT y Swagger/OpenAPI.',
                'Frontend: React, TypeScript, Vite y Tailwind CSS.',
                'Datos y despliegue: SQL Server, PostgreSQL y Docker. Cursando AWS Cloud Practitioner.',
            ],
            accion: { texto: 'Ver mi GitHub', url: profile.contacto.github },
        },
        cliente: {
            titular: 'Sistemas que tu negocio usa todos los días',
            resumen: 'Como freelance diseñé y construí por mi cuenta un sistema para restaurantes que hoy se usa todos los días.',
            puntos: [
                'Me encargo de todo: base de datos, backend, pantallas y publicación.',
                'Conecto sistemas que ya usas mediante integraciones.',
                'También automaticé la atención por correo y WhatsApp de un hotel.',
            ],
            accion: { texto: 'Cuéntame qué necesitas', url: es.contacto },
        },
    },
    en: {
        reclutador: {
            titular: 'Backend and full stack software engineer',
            resumen: 'I have worked at WebControl Systems since December 2024. Before that, I was a back-end developer at ALBIZIM and a web developer at Santa Ursula.',
            puntos: [
                'Focused on .NET, SQL Server, PostgreSQL and React.',
                'Computer and Systems Engineer, Universidad San Martín de Porres.',
                `${profile.ubicacion} · English C1${profile.disponible ? ' · Available' : ''}.`,
            ],
            accion: { texto: 'View my CV', url: en.cv },
        },
        'lider-tecnico': {
            titular: 'Data that adds up, even under concurrency',
            resumen: 'I work with both modern and legacy systems: I take part in migrating Classic ASP to .NET, and I optimize SQL Server queries and stored procedures.',
            puntos: [
                'Transactions and atomic updates to prevent race conditions.',
                'REST and SOAP integrations with external systems.',
                'MVC architecture, SOLID principles and automated tests.',
            ],
            accion: { texto: 'Read a case study', url: en.caso },
        },
        desarrollador: {
            titular: 'C#, SQL and React, end to end',
            resumen: 'What you are using is a real API: you can call it from your terminal with the command in the cURL tab.',
            puntos: [
                'Backend: ASP.NET Core, Entity Framework Core, JWT and Swagger/OpenAPI.',
                'Frontend: React, TypeScript, Vite and Tailwind CSS.',
                'Data and deployment: SQL Server, PostgreSQL and Docker. Taking the AWS Cloud Practitioner course.',
            ],
            accion: { texto: 'View my GitHub', url: profile.contacto.github },
        },
        cliente: {
            titular: 'Systems your business uses every day',
            resumen: 'As a freelancer, I designed and built on my own a restaurant system that is now used every day.',
            puntos: [
                'I handle everything: database, backend, screens and deployment.',
                'I connect the systems you already use through integrations.',
                'I also automated email and WhatsApp customer service for a hotel.',
            ],
            accion: { texto: 'Tell me what you need', url: en.contacto },
        },
    },
}
