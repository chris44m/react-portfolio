export const profileEn = {
    aprendiendo: ['AWS Cloud Practitioner (course)'],
    idiomas: [
        { idioma: 'Spanish', nivel: 'Native' },
        { idioma: 'English', nivel: 'C1' },
    ],
    cargos: {
        'WebControl Systems': 'Web Developer',
        ALBIZIM: 'Back-end Developer',
        'Santa Ursula': 'Web Developer',
    },
    proyectos: {
        restaurantes: {
            nombre: 'Restaurant Management System',
            tipo: 'Freelance · Full Stack',
            descripcion: 'A complete system for restaurants: tables and orders, menu and inventory with automatic stock deduction and recipe-based costing, cash register with daily reconciliation, payroll, profitability dashboard, thermal ticket printing and integration with SUNAT, the Peruvian tax authority, for electronic invoicing (in a test environment).',
            destacado: 'Transactional order closing with atomic stock updates to prevent race conditions under concurrent orders.',
        },
        hotel: {
            nombre: 'Customer Service Automation for a Hotel',
            tipo: 'Freelance · Automation',
            descripcion: 'An n8n workflow that classifies incoming emails and drafts replies from templates, plus a menu-based WhatsApp chatbot for rates, availability and reservations.',
            destacado: 'Staff review every email draft before it is sent.',
        },
        hncase: {
            nombre: 'HNCASE — Hospital Sterilization Center',
            tipo: 'Personal project · Full Stack',
            descripcion: "Web application to manage the workflow of a hospital's sterilization center: tracking of materials, cycles and processing records.",
            destacado: 'Designed end to end, from the data model to the interface, with an MVC architecture.',
        },
        'santa-ursula': {
            nombre: 'Reservation System — Santa Ursula',
            tipo: 'Web Developer',
            descripcion: 'Web reservation system for rooms and services, with a maintainable and scalable structure.',
            destacado: 'Cloud hosting setup and deployment on Heroku.',
        },
    },
}
