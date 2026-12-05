const express = require('express');
const path = require('path');
const site = require('./data/site');
const pages = require('./data/pages');
const { areas, bySlug } = require('./data/areas');
const { profiles, latestProfiles, rates, services, faqs, testimonials } = require('./data/content');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use('/css', express.static(path.join(__dirname, 'public/css')));
app.use('/js', express.static(path.join(__dirname, 'public/js')));
app.use('/images', express.static(path.join(__dirname, '../images')));
app.use('/fonts', express.static(path.join(__dirname, '../fonts')));

function localizeText(text, locName) {
  return String(text).replace(/\bPune\b/g, locName);
}

function localizedFaqs(locName) {
  return faqs.map((f) => ({
    q: localizeText(f.q, locName),
    a: localizeText(f.a, locName)
  }));
}

function localizedTestimonials(locName) {
  return testimonials.map((t) => ({
    ...t,
    text: localizeText(t.text, locName),
    meta: localizeText(t.meta, locName)
  }));
}

function localizedProfiles(locName) {
  return profiles.map((p) => ({
    ...p,
    desc: localizeText(p.desc, locName)
  }));
}

function localsBase(req, loc) {
  const locName = loc.name;
  return {
    site,
    loc,
    areas,
    phone: site.phone,
    phoneDisplay: site.phoneDisplay,
    whatsapp: site.whatsapp,
    profiles: localizedProfiles(locName),
    latestProfiles,
    rates,
    services,
    faqs: localizedFaqs(locName),
    testimonials: localizedTestimonials(locName),
    currentPath: req.path.replace(/\.html$/, '') || '/'
  };
}

function homeLoc() {
  return { name: 'Pune', slug: '', isHome: true };
}

function renderHome(req, res, loc) {
  const isArea = !loc.isHome;
  const title = isArea
    ? `${loc.name} Escorts & Call Girls 24×7 | Isha Das`
    : 'Pune Escorts & Call Girls 24/7 by Isha Das | ishadas.com';
  const description = isArea
    ? `Book verified ${loc.name} escorts and call girls with Isha Das. Discreet outcall, hotel visits, VIP companions near ${loc.name}, Pune — 24×7.`
    : 'Hiring our top Pune escorts call girl is pricey, but it is well worth it. Classy and stylish, exactly like a top model escort service in Pune.';
  const canonical = isArea ? `${site.domain}/${loc.slug}` : site.domain;

  res.render('index', {
    ...localsBase(req, loc),
    title,
    description,
    canonical,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': isArea ? 'WebPage' : 'Organization',
      name: isArea ? `${loc.name} Escorts` : site.brand,
      url: canonical,
      description,
      ...(isArea
        ? {
            about: {
              '@type': 'Service',
              name: `${loc.name} Escort Service`,
              areaServed: `${loc.name}, Pune`,
              provider: { '@type': 'Organization', name: site.brand, url: site.domain }
            }
          }
        : {
            telephone: site.phone,
            areaServed: 'Pune, Maharashtra'
          })
    }
  });
}

function pageJsonLd(page) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: page.title,
    description: page.description,
    url: `${site.domain}/${page.slug}`,
    isPartOf: {
      '@type': 'WebSite',
      name: site.brand,
      url: site.domain
    },
    about: {
      '@type': 'Organization',
      name: site.brand,
      url: site.domain,
      telephone: site.phone,
      areaServed: 'Pune'
    }
  };
}

function renderPage(req, res, slug) {
  const page = pages[slug];
  if (!page) {
    return res.status(404).render('404', {
      ...localsBase(req, homeLoc()),
      title: 'Page Not Found | Isha Das',
      description: 'The requested page was not found on ishadas.com.',
      canonical: `${site.domain}${req.path}`,
      jsonLd: { '@context': 'https://schema.org', '@type': 'WebPage', name: '404' }
    });
  }

  res.render('page', {
    ...localsBase(req, homeLoc()),
    page,
    title: page.title,
    description: page.description,
    canonical: `${site.domain}/${page.slug}`,
    jsonLd: pageJsonLd(page)
  });
}

app.get('/', (req, res) => renderHome(req, res, homeLoc()));

app.get(['/locations', '/locations.html'], (req, res) => {
  const title = 'Pune Locations | Call Girls Near Me — All Areas | Isha Das';
  const description = `Browse all ${areas.length}+ Pune location pages for escorts and call girls near you. Koregaon Park, Baner, Hinjewadi, Kothrud, PCMC and more — book discreetly with Isha Das.`;
  res.render('locations', {
    ...localsBase(req, homeLoc()),
    currentPath: '/locations',
    title,
    description,
    canonical: `${site.domain}/locations`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Pune Escort Locations',
      description,
      url: `${site.domain}/locations`,
      hasPart: areas.slice(0, 40).map((a) => ({
        '@type': 'WebPage',
        name: `${a.name} Escorts`,
        url: `${site.domain}/${a.slug}`
      }))
    }
  });
});

// Area landing pages (full homepage clone) — register before generic pages
areas.forEach((area) => {
  const handler = (req, res) => renderHome(req, res, { ...area, isHome: false });
  app.get(`/${area.slug}`, handler);
  app.get(`/${area.slug}.html`, handler);
});

// Content pages — skip slugs already used by area pages
const areaSlugs = new Set(areas.map((a) => a.slug));
Object.keys(pages).forEach((slug) => {
  if (areaSlugs.has(slug)) return;
  app.get(`/${slug}`, (req, res) => renderPage(req, res, slug));
  app.get(`/${slug}.html`, (req, res) => renderPage(req, res, slug));
});

app.get('/robots.txt', (req, res) => {
  res.type('text/plain').send(`User-agent: *
Allow: /

Sitemap: ${site.domain}/sitemap.xml
`);
});

app.get('/sitemap.xml', (req, res) => {
  const pageSlugs = Object.keys(pages).filter((s) => !areaSlugs.has(s));
  const urls = ['', 'locations', ...pageSlugs, ...areas.map((a) => a.slug)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (slug) => `  <url>
    <loc>${site.domain}/${slug}</loc>
    <changefreq>weekly</changefreq>
    <priority>${slug === '' ? '1.0' : slug.includes('-escorts') ? '0.85' : '0.8'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;
  res.type('application/xml').send(body);
});

app.use((req, res) => {
  res.status(404).render('404', {
    ...localsBase(req, homeLoc()),
    title: 'Page Not Found | Isha Das',
    description: 'The requested page was not found on ishadas.com.',
    canonical: `${site.domain}${req.path}`,
    jsonLd: { '@context': 'https://schema.org', '@type': 'WebPage', name: '404' }
  });
});

app.listen(PORT, () => {
  console.log(`Isha Das site running at http://localhost:${PORT}`);
  console.log(`Area pages: ${areas.length}`);
});
