const fs = require('fs');
const path = require('path');

const DOMAIN = 'https://invite.arshaproject.id';

function esc(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function setMeta(html, key, value) {
  const re = new RegExp('(<meta[^>]+(?:name|property)="' + key + '"[^>]+content=")[^"]*(")', 'i');
  if (re.test(html)) return html.replace(re, '$1' + esc(value) + '$2');
  return html.replace('</head>', '  <meta property="' + key + '" content="' + esc(value) + '">\n</head>');
}

for (const folder of fs.readdirSync('.', { withFileTypes: true })) {
  if (!folder.isDirectory() || folder.name.startsWith('.')) continue;

  const indexPath = path.join(folder.name, 'index.html');
  const configPath = path.join(folder.name, 'js', 'config.js');
  if (!fs.existsSync(indexPath) || !fs.existsSync(configPath)) continue;

  const window = {};
  eval(fs.readFileSync(configPath, 'utf8'));
  const c = window.WEDDING_CONFIG;
  if (!c) continue;

  const url = DOMAIN + '/' + folder.name + '/';
  const image = url + (c.media.heroPoster || 'assets/images/hero-prewedding.jpg');
  const ogDesc = c.displayDate + ' • ' + c.location.venueName + '. Ketuk untuk membuka undangan digital personal Anda.';

  let html = fs.readFileSync(indexPath, 'utf8');
  html = html.replace(/<title>[^<]*<\/title>/i, '<title>' + esc(c.site.title) + ' | Modern Balinese Luxury Invitation</title>');
  html = setMeta(html, 'description', c.site.description);
  html = setMeta(html, 'og:url', url);
  html = setMeta(html, 'og:title', 'The Wedding of ' + c.couple.shortNames + ' — ' + c.displayLocationShort);
  html = setMeta(html, 'og:description', ogDesc);
  html = setMeta(html, 'og:image', image);
  html = setMeta(html, 'twitter:title', 'The Wedding of ' + c.couple.shortNames);
  html = setMeta(html, 'twitter:description', ogDesc);
  html = setMeta(html, 'twitter:image', image);

  fs.writeFileSync(indexPath, html);
  console.log('Meta updated:', folder.name);
}
