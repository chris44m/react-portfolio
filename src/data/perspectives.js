import { profile, siteUrl } from './profile.js'

export const perspectives = {
    reclutador: {
        titular: 'Ingeniero de software backend y full stack',
        resumen: 'Trabajo en WebControl Systems desde diciembre de 2024. Antes fui desarrollador back-end en ALBIZIM y desarrollador web en Santa Ursula.',
        puntos: [
            'Especializado en .NET, SQL Server, PostgreSQL y React.',
            'Ingeniero de Computación y Sistemas, Universidad San Martín de Porres.',
            `${profile.ubicacion} · Inglés C1${profile.disponible ? ' · Disponible' : ''}.`,
        ],
        accion: { texto: 'Ver mi CV', url: `${siteUrl}/cv` },
    },
    'lider-tecnico': {
        titular: 'Datos que cuadran, también bajo concurrencia',
        resumen: 'Trabajo con sistemas modernos y heredados: participo en la migración de ASP Clásico a .NET y optimizo consultas y procedimientos almacenados en SQL Server.',
        puntos: [
            'Transacciones y actualizaciones atómicas para evitar condiciones de carrera.',
            'Integraciones REST y SOAP con sistemas externos.',
            'Arquitectura MVC, principios SOLID y pruebas automatizadas.',
        ],
        accion: { texto: 'Leer un caso de estudio', url: `${siteUrl}/proyectos/restaurantes` },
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
        accion: { texto: 'Cuéntame qué necesitas', url: `${siteUrl}/#contacto` },
    },
}
