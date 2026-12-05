Isha Das Website — Upload Guide (ishadas.com)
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
116 local area pages, robots.txt, sitemap.xml, 404.
