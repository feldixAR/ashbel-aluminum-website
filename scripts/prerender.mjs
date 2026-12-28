import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const outputDirectory = path.join(projectRoot, 'dist')
const siteUrl = 'https://www.alumashbel.co.il'

function escapeAttribute(value) {
  return String(value ?? '').replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
}

function escapeXml(value) {
  return String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;')
}

function canonicalFor(route) {
  let clean = route === '/' ? '/' : route
  while (clean !== '/' && clean.endsWith('/')) clean = clean.slice(0, -1)
  return new URL(clean === '/' ? '/' : clean + '/', siteUrl).href
}

function updateMeta(html, attribute, key, content) {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const expression = new RegExp(`<meta\\s+[^>]*${attribute}=["']${escapedKey}["'][^>]*>`, 'i')
  const tag = `<meta ${attribute}="${escapeAttribute(key)}" content="${escapeAttribute(content)}" />`
  if (expression.test(html)) return html.replace(expression, tag)
  return html.replace('</head>', '  ' + tag + '\n  </head>')
}

function updateCanonical(html, canonical) {
  const expression = /<link\s+[^>]*rel=["']canonical["'][^>]*>/i
  const tag = `<link rel="canonical" href="${escapeAttribute(canonical)}" />`
  return expression.test(html) ? html.replace(expression, tag) : html.replace('</head>', '  ' + tag + '\n  </head>')
}

function updateTitle(html, title) {
  const tag = `<title>${escapeAttribute(title)}</title>`
  return html.includes('<title>')
    ? html.replace(/<title>[\s\S]*?<\/title>/i, tag)
    : html.replace('</head>', '  ' + tag + '\n  </head>')
}

function pageMetadata(route, pages, solutions, articles, articleRoute, siteInfo) {
  const page = pages[route]
  if (page) {
    return {
      title: page.seoTitle || page.title,
      description: page.description,
      image: page.hero?.image,
      imageAlt: page.hero?.alt,
    }
  }

  const solution = solutions.find((item) => `${siteInfo.routes.systems}/${item.slug}` === route)
  if (solution) {
    return {
      title: solution.seoTitle || `${solution.title} | אשבל אלומיניום`,
      description: solution.seoDescription || solution.text,
      image: solution.image,
      imageAlt: solution.alt,
    }
  }

  const article = articles.find((item) => articleRoute(item) === route)
  if (article) {
    return {
      title: article.seoTitle || `${article.title} | אשבל אלומיניום`,
      description: article.description,
      image: article.image,
      imageAlt: article.alt,
    }
  }

  throw new Error(`לא נמצאו פרטי SEO עבור הנתיב: ${route}`)
}

function applyPageMetadata(template, route, metadata, siteInfo, asset) {
  const canonical = canonicalFor(route)
  const image = new URL(asset(metadata.image || 'media/projects/sharon-private-home/living-vitrine.webp'), siteUrl).href
  let html = updateTitle(template, metadata.title)
  html = updateMeta(html, 'name', 'description', metadata.description)
  html = updateMeta(html, 'name', 'robots', 'index, follow, max-image-preview:large')
  html = updateMeta(html, 'property', 'og:type', 'website')
  html = updateMeta(html, 'property', 'og:locale', 'he_IL')
  html = updateMeta(html, 'property', 'og:site_name', siteInfo.shortName)
  html = updateMeta(html, 'property', 'og:title', metadata.title)
  html = updateMeta(html, 'property', 'og:description', metadata.description)
  html = updateMeta(html, 'property', 'og:url', canonical)
  html = updateMeta(html, 'name', 'twitter:card', 'summary_large_image')
  html = updateMeta(html, 'name', 'twitter:title', metadata.title)
  html = updateMeta(html, 'name', 'twitter:description', metadata.description)
  if (image) {
    html = updateMeta(html, 'property', 'og:image', image)
    html = updateMeta(html, 'property', 'og:image:alt', metadata.imageAlt || 'ויטרינה בגוון בהיר בסלון בית פרטי בשרון הפונה לחצר')
    html = updateMeta(html, 'name', 'twitter:image', image)
  }
  const business = siteUrl + '/#business'
  const site = siteUrl + '/#website'
  const page = canonical + '#webpage'
  const parts = route.split('/').filter(Boolean)
  const article = parts.length === 2 && route.startsWith(siteInfo.routes.knowledge + '/')
  const graph = [
    {
      '@type': 'Organization', '@id': business, name: siteInfo.shortName, alternateName: siteInfo.name,
      url: siteUrl + '/', telephone: siteInfo.phone, email: siteInfo.email,
      logo: new URL(asset(siteInfo.searchLogo || siteInfo.logo), siteUrl).href, areaServed: ['ראש העין', 'פתח תקווה', 'השרון', 'מרכז הארץ', 'השומרון'].map(name => ({ '@type': 'Place', name })),
      location: { '@type': 'Place', name: siteInfo.location }, description: siteInfo.description,
    },
    { '@type': 'WebSite', '@id': site, url: siteUrl + '/', name: siteInfo.shortName, alternateName: siteInfo.name, inLanguage: 'he-IL', publisher: { '@id': business } },
    {
      '@type': route === siteInfo.routes.contact ? 'ContactPage' : route === siteInfo.routes.about ? 'AboutPage' : 'WebPage',
      '@id': page, url: canonical, name: metadata.title, description: metadata.description,
      isPartOf: { '@id': site }, inLanguage: 'he-IL',
      ...(parts.length && { breadcrumb: { '@id': canonical + '#breadcrumbs' } }),
    },
  ]
  if (parts.length) {
    const labels = { 'מוצרים': 'מוצרים', 'פרויקטים': 'עבודות לדוגמה', 'מהשטח': 'מרכז ידע' }
    const trail = ['ראשי', ...parts.map(part => labels[part] || part.replaceAll('-', ' '))]
    trail[trail.length - 1] = metadata.title.startsWith(siteInfo.shortName + ' | ') ? metadata.title.split(' | ')[1] : metadata.title.split(' | ')[0]
    graph.push({
      '@type': 'BreadcrumbList', '@id': canonical + '#breadcrumbs',
      itemListElement: trail.map((name, i) => ({
        '@type': 'ListItem', position: i + 1, name,
        item: canonicalFor('/' + parts.slice(0, i).join('/')),
      })),
    })
  }
  if (article) {
    html = updateMeta(html, 'property', 'og:type', 'article')
    graph.push({
      '@type': 'Article', headline: metadata.title.split(' | ')[0], mainEntityOfPage: { '@id': page },
      description: metadata.description, inLanguage: 'he-IL', author: { '@id': business },
      publisher: { '@id': business }, ...(image && { image }),
    })
  }
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c')
  html = html.replace('</head>', () => '<script type="application/ld+json">' + json + '</script>\n  </head>')
  return updateCanonical(html, canonical)
}

const server = await createServer({
  configFile: path.join(projectRoot, 'vite.config.js'),
  mode: 'production',
  server: { middlewareMode: true, hmr: false },
  appType: 'custom',
})

try {
  const [{ default: App }, { pages }, { articles, articleRoute }, { routes, siteInfo, asset }, { solutions }] = await Promise.all([
    server.ssrLoadModule('/src/App.jsx'),
    server.ssrLoadModule('/src/content/pages.js'),
    server.ssrLoadModule('/src/content/articles.js'),
    server.ssrLoadModule('/src/content/siteInfo.js'),
    server.ssrLoadModule('/src/content/solutions.js'),
  ])

  const routeList = [...new Set([
    ...Object.keys(pages),
    ...solutions.map((item) => `${routes.systems}/${item.slug}`),
    ...articles.map((article) => articleRoute(article)),
  ])]
  const template = await readFile(path.join(outputDirectory, 'index.html'), 'utf8')
  if (!template.includes('<div id="root"></div>')) {
    throw new Error('לא נמצא root ריק בתבנית dist/index.html')
  }

  for (const route of routeList) {
    globalThis.__ASHBEL_PRERENDER_PATH__ = route
    const markup = renderToString(createElement(App))
    const metadata = pageMetadata(route, pages, solutions, articles, articleRoute, { ...siteInfo, routes })
    let html = applyPageMetadata(template, route, metadata, { ...siteInfo, routes }, asset)
    html = html.replace(
      '<div id="root"></div>',
      `<div id="root" data-prerender-route="${escapeAttribute(route)}">${markup}</div>`,
    )

    const segments = decodeURIComponent(route).split('/').filter(Boolean)
    const destination = segments.length
      ? path.join(outputDirectory, ...segments, 'index.html')
      : path.join(outputDirectory, 'index.html')
    await mkdir(path.dirname(destination), { recursive: true })
    await writeFile(destination, html, 'utf8')

    const h1Count = (markup.match(/<h1(?:\s|>)/g) || []).length
    const imageTags = markup.match(/<img\b[^>]*>/g) || []
    const imagesWithoutAlt = imageTags.filter((tag) => !/\balt=["'][^"']*["']/i.test(tag))
    if (h1Count !== 1) throw new Error(`${route}: מצופה H1 אחד, נמצאו ${h1Count}`)
    if (imagesWithoutAlt.length) throw new Error(`${route}: נמצאו תמונות ללא alt`)
    if (!html.includes(`<link rel="canonical" href="${canonicalFor(route)}"`)) {
      throw new Error(`${route}: canonical חסר או שגוי`)
    }
  }

  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...routeList.map((route) => `  <url><loc>${escapeXml(canonicalFor(route))}</loc></url>`),
    '</urlset>',
    '',
  ].join('\n')
  await writeFile(path.join(outputDirectory, 'sitemap.xml'), sitemap, 'utf8')
  await writeFile(
    path.join(outputDirectory, 'robots.txt'),
    'User-agent: *\nAllow: /\n\nSitemap: ' + siteUrl + '/sitemap.xml\n',
    'utf8',
  )

  console.log(`נוצרו ${routeList.length} דפים סטטיים עם metadata, canonical, alt ו-sitemap.`)
} finally {
  await server.close()
}
