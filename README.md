# Christian Arias · Portafolio

Portafolio personal de **Christian Arias**, Software Engineer en Arequipa, Perú. Desarrollador backend y full stack con .NET, ASP.NET Core, SQL Server, PostgreSQL y React.

**Sitio:** https://react-portfolio-gamma-three.vercel.app · **English:** https://react-portfolio-gamma-three.vercel.app/en

![Vista previa del portafolio](public/og-image.png)

## Secciones

- **Inicio:** presentación con un explorador que consulta en vivo la API del portafolio (ver abajo).
- **Sobre mí:** experiencia y enfoque, con un cubo 3D de las tecnologías principales.
- **Proyectos:** sistema de gestión para restaurantes, automatización de atención al cliente para un hotel, HNCASE (central de esterilización) y sistema de reservas Santa Ursula.
- **Caso de estudio** (`/proyectos/restaurantes`): arquitectura interactiva, decisiones técnicas y una simulación de cobros concurrentes.
- **Contacto:** formulario con envío por EmailJS y enlaces a correo, LinkedIn, GitHub y WhatsApp.
- **CV:** visor del currículum en PDF con descarga en español e inglés.

## Idiomas

El sitio está en español (`/`) e inglés (`/en`). El botón `ES / EN` del menú abre la misma página en el otro idioma.

| Página | Español | Inglés |
|---|---|---|
| Inicio | `/` | `/en` |
| Caso de estudio | `/proyectos/restaurantes` | `/en/projects/restaurants` |
| CV | `/cv` | `/en/cv` |

El build genera un HTML por página e idioma con su título, descripción e imagen para compartir.

## Explorador de API

La portada consulta los endpoints reales del sitio y muestra cada respuesta como texto (**Vista**), **JSON** o comando **cURL**.

- **¿Quién me visita?** adapta la presentación para reclutador, líder técnico, desarrollador o cliente.
- **¿Puedes romperla?** envía peticiones inválidas y muestra los errores que devuelve la API.

Si no hay conexión, usa los datos locales y lo indica.

## API

```bash
curl https://react-portfolio-gamma-three.vercel.app/api/christian
```

| Endpoint | Parámetro opcional | Respuesta |
|---|---|---|
| `GET /api/christian` | `para`: `reclutador`, `lider-tecnico`, `desarrollador` o `cliente` | Perfil completo, o un resumen según quién lee |
| `GET /api/experiencia` | — | Empresas, cargos y fechas |
| `GET /api/proyectos` | `stack`: nombre de una tecnología | Proyectos, filtrados si se indica |

Todos los endpoints aceptan `lang=en` para recibir los textos en inglés. Los nombres de los campos no cambian.

| Código | Cuándo |
|---|---|
| `400` | El parámetro no es válido |
| `404` | La ruta no existe |
| `405` | El método no es `GET` |

Las respuestas son `application/json` con CORS abierto. Las correctas se guardan 1 hora en la CDN de Vercel.

Los datos salen de `src/data/`, la misma fuente que usan las secciones del sitio. En desarrollo, la API responde en `http://localhost:3000/api`.

## Stack

| | |
|---|---|
| Framework | React 19 + React Router 7 |
| Build | Vite 8 |
| Estilos | Sass (SCSS) con variables de diseño |
| Tipografías | Inter y JetBrains Mono (`@fontsource`) |
| Íconos | Font Awesome 7 y Devicon |
| PDF | react-pdf 11 |
| Formulario | EmailJS |
| Hosting | Vercel |

## Cómo correrlo

Requiere **Node.js 22.13 o superior**.

```bash
npm install
npm run dev
```

El sitio queda en http://localhost:3000.

| Script | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción en `dist/` |
| `npm run preview` | Sirve el build de producción localmente |

## Estructura

```
src/
├── assets/          CV en PDF (ES y EN)
├── components/
│   ├── Navbar/      Barra superior con navegación por secciones
│   ├── Main/        Página única que compone las secciones
│   ├── Home/        Portada
│   ├── ApiExplorer/ Explorador de la API en la portada
│   ├── About/       Sobre mí y cubo de tecnologías
│   ├── Projects/    Tarjetas de proyectos
│   ├── CaseStudy/ Caso de estudio y simulación de concurrencia
│   ├── Contact/     Formulario y enlaces de contacto
│   └── Resume/      Visor del CV
├── data/            Datos del perfil (fuente única para el sitio y la API)
├── i18n/            Rutas, textos de la interfaz y metadatos por idioma
└── styles/          Variables de diseño y estilos globales
api/
├── christian.js     GET /api/christian
├── experiencia.js   GET /api/experiencia
├── proyectos.js     GET /api/proyectos
└── [recurso].js     Error 404 para el resto de rutas
```

## Contacto

- Correo: chris.29.01.44@gmail.com
- LinkedIn: [christian-alfredo-arias-bejar](https://www.linkedin.com/in/christian-alfredo-arias-bejar-7a835a21b/)
- GitHub: [chris44m](https://github.com/chris44m)
