/**
 * Renders every page to /dist as static HTML for shared hosting deploy.
 */
const fs = require('fs');
const path = require('path');
const ejs = require('ejs');

const site = require('./data/site');
const pages = require('./data/pages');
const { areas } = require('./data/areas');
const { profiles, latestProfiles, rates, services, faqs, testimonials } = require('./data/content');

const ROOT = __dirname;
const DIST = path.join(ROOT, 'dist');
const VIEWS = path.join(ROOT, 'views');

function rimraf(dir) {
  if (fs.existsSync(dir)) fs.rmSync(dir, { recursive: true, force: true });
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function copyDir(src, dest) {
  ensureDir(dest);
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

function localizeText(text, locName) {
  return String(text).replace(/\bPune\b/g, locName);
}

function localizedFaqs(locName) {
  return faqs.map((f) => ({ q: localizeText(f.q, locName), a: localizeText(f.a, locName) }));
}

function localizedTestimonials(locName) {
  return testimonials.map((t) => ({
    ...t,
    text: localizeText(t.text, locName),
    meta: localizeText(t.meta, locName)
  }));
}

function localizedProfiles(locName) {
  return profiles.map((p) => ({ ...p, desc: localizeText(p.desc, locName) }));
}

function homeLoc() {
  return { name: 'Pune', slug: '', isHome: true };
}

function baseLocals(loc, pathname) {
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
    currentPath: pathname
  };
}

async function render(view, data) {
  const file = path.join(VIEWS, view);
  return ejs.renderFile(file, data, { async: false });
}

function writeHtml(relPath, html) {
  const out = path.join(DIST, relPath);
  ensureDir(path.dirname(out));
  fs.writeFileSync(out, html, 'utf8');
}

async function build() {
  rimraf(DIST);
  ensureDir(DIST);

  // Assets
  copyDir(path.join(ROOT, 'public/css'), path.join(DIST, 'css'));
  copyDir(path.join(ROOT, 'public/js'), path.join(DIST, 'js'));
  copyDir(path.join(ROOT, 'images'), path.join(DIST, 'images'));
  copyDir(path.join(ROOT, 'fonts'), path.join(DIST, 'fonts'));

  // Homepage
  {
    const loc = homeLoc();
    const title = 'Pune Escorts & Call Girls 24/7 by Isha Das | ishadas.com';
    const description =
      'Hiring our top Pune escorts call girl is pricey, but it is well worth it. Classy and stylish, exactly like a top model escort service in Pune.';
    const html = await render('index.ejs', {
      ...baseLocals(loc, '/'),
      title,
      description,
      canonical: site.domain,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: site.brand,
        url: site.domain,
        telephone: site.phone,
        description,
        areaServed: 'Pune, Maharashtra',
        image: `${site.domain}/images/prisha-model-call-girl-pune.jpg`
      }
    });
    writeHtml('index.html', html);
  }

  // Locations directory
  {
    const title = 'Pune Locations | Call Girls Near Me — All Areas | Isha Das';
    const description = `Browse all ${areas.length}+ Pune location pages for escorts and call girls near you. Koregaon Park, Baner, Hinjewadi, Kothrud, PCMC and more — book discreetly with Isha Das.`;
    const html = await render('locations.ejs', {
      ...baseLocals(homeLoc(), '/locations'),
      title,
      description,
      canonical: `${site.domain}/locations`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Pune Escort Locations',
        description,
        url: `${site.domain}/locations`
      }
    });
    writeHtml('locations.html', html);
  }

  // Content pages (skip area slug collisions)
  const areaSlugs = new Set(areas.map((a) => a.slug));
  for (const slug of Object.keys(pages)) {
    if (areaSlugs.has(slug)) continue;
    const page = pages[slug];
    const html = await render('page.ejs', {
      ...baseLocals(homeLoc(), `/${slug}`),
      page,
      title: page.title,
      description: page.description,
      canonical: `${site.domain}/${slug}`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: page.title,
        description: page.description,
        url: `${site.domain}/${slug}`,
        isPartOf: { '@type': 'WebSite', name: site.brand, url: site.domain }
      }
    });
    writeHtml(`${slug}.html`, html);
  }

  // Area landing pages
  for (const area of areas) {
    const loc = { ...area, isHome: false };
    const title = `${area.name} Escorts & Call Girls 24×7 | Isha Das`;
    const description = `Book verified ${area.name} escorts and call girls with Isha Das. Discreet outcall, hotel visits, VIP companions near ${area.name}, Pune — 24×7.`;
    const canonical = `${site.domain}/${area.slug}`;
    const html = await render('index.ejs', {
      ...baseLocals(loc, `/${area.slug}`),
      title,
      description,
      canonical,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: `${area.name} Escorts`,
        description,
        url: canonical,
        about: {
          '@type': 'Service',
          name: `${area.name} Escort Service`,
          areaServed: `${area.name}, Pune`,
          provider: { '@type': 'Organization', name: site.brand, url: site.domain }
        }
      }
    });
    writeHtml(`${area.slug}.html`, html);
  }

  // 404
  {
    const html = await render('404.ejs', {
      ...baseLocals(homeLoc(), '/404'),
      title: 'Page Not Found | Isha Das',
      description: 'The requested page was not found on ishadas.com.',
      canonical: `${site.domain}/404`,
      jsonLd: { '@context': 'https://schema.org', '@type': 'WebPage', name: '404' }
    });
    writeHtml('404.html', html);
  }

  // robots + sitemap
  const pageSlugs = Object.keys(pages).filter((s) => !areaSlugs.has(s));
  const urls = ['', 'locations', ...pageSlugs, ...areas.map((a) => a.slug)];
  fs.writeFileSync(
    path.join(DIST, 'robots.txt'),
    `User-agent: *
Allow: /

Sitemap: ${site.domain}/sitemap.xml
`
  );

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (slug) => `  <url>
    <loc>${site.domain}/${slug}</loc>
    <changefreq>weekly</changefreq>
    <priority>${slug === '' ? '1.0' : slug === 'locations' ? '0.9' : '0.8'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;
  fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemap);

  // Apache helpers for clean URLs + SEO hosting
  fs.writeFileSync(
    path.join(DIST, '.htaccess'),
    `Options -Indexes
ErrorDocument 404 /404.html

RewriteEngine On

# Force HTTPS (uncomment on live SSL)
# RewriteCond %{HTTPS} off
# RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# Remove trailing slash except root
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.+)/$ /$1 [R=301,L]

# Serve clean URLs as .html
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_FILENAME}.html -f
RewriteRule ^(.+)$ $1.html [L]

# Cache static assets
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType text/css "access plus 7 days"
  ExpiresByType application/javascript "access plus 7 days"
  ExpiresByType image/jpeg "access plus 30 days"
  ExpiresByType image/png "access plus 30 days"
  ExpiresByType image/svg+xml "access plus 30 days"
  ExpiresByType image/webp "access plus 30 days"
</IfModule>

<IfModule mod_headers.c>
  Header set X-Content-Type-Options "nosniff"
  Header set Referrer-Policy "strict-origin-when-cross-origin"
</IfModule>
`
  );

  fs.writeFileSync(
    path.join(DIST, 'README-UPLOAD.txt'),
    `Isha Das Website — Upload Guide (ishadas.com)
============================================

1) Upload EVERYTHING inside this folder to your domain DOCUMENT ROOT
   (public_html / www / htdocs) — not inside a subfolder.

2) After upload, open:
   https://ishadas.com/
   https://ishadas.com/locations
   https://ishadas.com/sitemap.xml
   https://ishadas.com/robots.txt

3) Google Search Console:
   - Add property https://ishadas.com
   - Submit sitemap: https://ishadas.com/sitemap.xml
   - Request indexing for Home + top location pages

4) Optional SSL:
   Enable HTTPS in hosting panel, then uncomment HTTPS lines in .htaccess

5) Phone/WhatsApp:
   Update number in live pages later or rebuild after changing
   nodejs/data/site.js phone fields and running: npm run build

Pages included: home, locations directory, service/category pages,
${areas.length} local area pages, robots.txt, sitemap.xml, 404.
`
  );

  const htmlCount = urls.length + 1; // +404
  console.log(`Built ${htmlCount}+ HTML files into ${DIST}`);
}

build().catch((err) => {
  console.error(err);
  process.exit(1);
});
