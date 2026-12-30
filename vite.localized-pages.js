import { allMeta, getMeta } from './src/i18n/meta.js'
import { languages } from './src/i18n/routes.js'
import { siteUrl } from './src/data/profile.js'

const escapeHtml = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const replaceOnce = (html, pattern, value) => {
  if (!pattern.test(html)) throw new Error(`index.html no contiene ${pattern}`)
  return html.replace(pattern, (match, before, after) => `${before}${escapeHtml(value)}${after}`)
}

const metaTag = (attribute, name) => new RegExp(`(<meta\\s+${attribute}="${name}"\\s+content=")[^"]*(")`)

const absolute = (path) => `${siteUrl}${path}`

const renderPage = (template, meta) => {
  const values = [
    [/(<html lang=")[^"]*(")/, meta.lang],
    [/(<title>)[^<]*(<\/title>)/, meta.title],
    [/(<noscript>)[^<]*(<\/noscript>)/, meta.noscript],
    [metaTag('name', 'description'), meta.description],
    [metaTag('property', 'og:locale'), meta.locale],
    [metaTag('property', 'og:title'), meta.title],
    [metaTag('property', 'og:description'), meta.description],
    [metaTag('property', 'og:url'), absolute(meta.path)],
    [metaTag('property', 'og:image'), absolute(meta.image)],
    [metaTag('property', 'og:image:alt'), meta.imageAlt],
    [metaTag('name', 'twitter:title'), meta.title],
    [metaTag('name', 'twitter:description'), meta.description],
    [metaTag('name', 'twitter:image'), absolute(meta.image)],
  ]
  const html = values.reduce((current, [pattern, value]) => replaceOnce(current, pattern, value), template)
  const links = [
    `<link rel="canonical" href="${absolute(meta.path)}" />`,
    ...languages.map((lang) => `<link rel="alternate" hreflang="${lang}" href="${absolute(getMeta(lang, meta.page).path)}" />`),
  ]
  return html.replace('</head>', `${links.map((link) => `  ${link}\n  `).join('')}</head>`)
}

export const localizedPages = () => ({
  name: 'localized-pages',
  apply: 'build',
  enforce: 'post',
  generateBundle: {
    order: 'post',
    handler(options, bundle) {
      const template = bundle['index.html'].source.toString()
      allMeta.forEach((meta) => {
        const source = renderPage(template, meta)
        if (meta.path === '/') bundle['index.html'].source = source
        else this.emitFile({ type: 'asset', fileName: `${meta.path.slice(1)}/index.html`, source })
      })
    },
  },
})
