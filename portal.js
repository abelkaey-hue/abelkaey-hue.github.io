/* Kaey Technologies website.
   CONFIG below is what every visitor sees. Edit it by hand, or use Admin > "Export Updated portal.js".
   Default Admin PIN: 1234  (change it in Admin > Security, then export and upload this file). */
(() => {
  'use strict';

  /* CONFIG-START */
  const VIDEO_TUTORIALS = [
  {
    "id": "install",
    "title": "Installing Bliss POS on Windows & Tablets",
    "product": "Bliss POS",
    "topic": "Bliss POS Setup",
    "url": "",
    "duration": "",
    "description": "Download and run the Windows installer, then add the web app to an Android tablet.",
    "thumbnail": ""
  },
  {
    "id": "first-sale",
    "title": "Adding Products & Making Your First Sale",
    "product": "Bliss POS",
    "topic": "Sales & Inventory",
    "url": "",
    "duration": "",
    "description": "Add items and prices, ring up a sale and print the receipt.",
    "thumbnail": ""
  },
  {
    "id": "updates",
    "title": "How In-App Over-The-Air Updates Work",
    "product": "Bliss POS",
    "topic": "Updates & Backups",
    "url": "",
    "duration": "",
    "description": "What the update message means, and how to install now or later.",
    "thumbnail": ""
  }
];
  const CONFIG = {
  "pinHash": "03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4",
  "announcement": {
    "enabled": true,
    "text": "Bliss POS Public Beta is live. Free for testing!"
  },
  "supportEmail": "",
  "whatsapp": [
    [
      "+260964347975",
      "+260 964 347 975"
    ],
    [
      "+260978910667",
      "+260 978 910 667"
    ]
  ],
  "hardware": [
    [
      "Windows 10 or 11 PC or tablet (64-bit)",
      "Not yet confirmed",
      "The desktop app is built for this."
    ],
    [
      "Android tablet",
      "Not yet confirmed",
      "Uses the web app in Chrome."
    ],
    [
      "58mm thermal receipt printer",
      "Not yet confirmed",
      "Needs testing with your model and driver."
    ],
    [
      "80mm thermal receipt printer",
      "Not yet confirmed",
      "Needs testing with your model and driver."
    ],
    [
      "USB barcode scanner",
      "Not yet confirmed",
      "Keyboard-mode scanners should work."
    ],
    [
      "Bluetooth barcode scanner",
      "Not yet confirmed",
      "Pair it in keyboard mode."
    ]
  ],
  "catalog": [
    {
      "id": "bliss-pos",
      "name": "Bliss POS",
      "icon": "data:image/png;base64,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",
      "tagline": "Point of sale for shops with more than one department.",
      "category": "Retail & POS",
      "status": "Public Beta",
      "repo": "abelkaey-hue/bliss-pos-releases",
      "platforms": [
        "Windows",
        "Android Tablet"
      ],
      "features": [
        "Keeps selling without internet",
        "Several departments in one till",
        "Sell by item or by weight",
        "Stock control and Z-Reports",
        "Staff roles with PINs"
      ],
      "requirements": [
        "Windows 10 or later, 64-bit",
        "Android tablet with an up-to-date Chrome browser",
        "Internet only for downloads, updates and online backup"
      ],
      "androidUrl": "",
      "hidden": false
    },
    {
      "id": "stock-books",
      "name": "Kaey Stock & Books",
      "icon": "",
      "tagline": "Stock and simple accounts for small businesses.",
      "category": "Inventory & Accounting",
      "status": "Coming Soon",
      "repo": "",
      "platforms": [
        "Windows"
      ],
      "features": [],
      "requirements": [],
      "androidUrl": "",
      "hidden": false
    },
    {
      "id": "field-orders",
      "name": "Kaey Field Orders",
      "icon": "",
      "tagline": "Take customer orders on a tablet, away from the counter.",
      "category": "Retail & POS",
      "status": "Coming Soon",
      "repo": "",
      "platforms": [
        "Android Tablet"
      ],
      "features": [],
      "requirements": [],
      "androidUrl": "",
      "hidden": false
    },
    {
      "id": "toolbox",
      "name": "Kaey Toolbox",
      "icon": "",
      "tagline": "Small everyday tools for the shop computer.",
      "category": "Utilities",
      "status": "Coming Soon",
      "repo": "",
      "platforms": [
        "Windows"
      ],
      "features": [],
      "requirements": [],
      "androidUrl": "",
      "hidden": false
    }
  ]
};
  /* CONFIG-END */

  const CATEGORIES = ['Retail & POS', 'Inventory & Accounting', 'Utilities'];
  const PLATFORMS = ['Windows', 'Android Tablet'];
  const STATUSES = ['Public Beta', 'Stable', 'In Development', 'Coming Soon'];
  const DEFAULT_REPO = 'abelkaey-hue/bliss-pos-releases';
  const TOPICS = ['Bliss POS Setup', 'Sales & Inventory', 'Hardware & Printers', 'Updates & Backups'];
  const KEY = 'kaey-admin-v1', TOKEN_KEY = 'kaey-gh-token-v1';
  const EDITABLE = { announcement: 'banner', catalog: 'catalog', tutorials: 'videos', supportEmail: 'support email', pinHash: 'PIN' };

  /* ---------- Small helpers ---------- */
  const $ = (id) => document.getElementById(id);
  const h = (tag, props, ...kids) => {
    const el = document.createElement(tag);
    Object.entries(props || {}).forEach(([k, v]) => { if (k === 'on') Object.entries(v).forEach(([e, f]) => el.addEventListener(e, f)); else if (v !== false && v != null) el.setAttribute(k, v === true ? '' : v); });
    kids.flat(Infinity).forEach((c) => { if (c != null && c !== false && c !== '') el.append(c.nodeType ? c : document.createTextNode(String(c))); });
    return el;
  };
  const read = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const write = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); return true; } catch (e) { return false; } };
  const newTab = { target: '_blank', rel: 'noopener' };
  const openTab = (url) => window.open(url, '_blank', 'noopener');
  const copy = (x) => JSON.parse(JSON.stringify(x));
  const bullets = (items) => h('ul', null, items.map((t) => h('li', null, t)));
  const lines = (t) => String(t || '').split('\n').map((l) => l.replace(/^\s*[-*•]\s*/, '').trim()).filter(Boolean);

  /* ---------- Unpublished Admin changes (this browser only) ----------
     Each saved change remembers which file value it replaced. Once the file changes, the old copy is ignored. */
  let saved = {};
  try { saved = JSON.parse(read(KEY)) || {}; } catch (e) {}
  const inFile = (name) => name === 'tutorials' ? VIDEO_TUTORIALS : CONFIG[name];
  const get = (name) => saved[name] && saved[name].base === JSON.stringify(inFile(name)) ? copy(saved[name].value) : copy(inFile(name));
  const set = (name, value) => {
    if (JSON.stringify(value) === JSON.stringify(inFile(name))) delete saved[name]; else saved[name] = { base: JSON.stringify(inFile(name)), value };
    const ok = write(KEY, JSON.stringify(saved));
    drawPublic();
    return ok;
  };
  const pending = () => Object.keys(EDITABLE).filter((n) => JSON.stringify(get(n)) !== JSON.stringify(inFile(n)));

  /* ---------- GitHub Releases ---------- */
  const api = (repo) => 'https://api.github.com/repos/' + repo + '/releases';
  const releasesPage = (repo) => 'https://github.com/' + repo + '/releases';
  const validRepo = (r) => /^[\w.-]+\/[\w.-]+$/.test(r || '');
  const ver = (v) => String(v || '').replace(/^v/i, '').split('.').map((n) => parseInt(n, 10) || 0);
  const cmp = (a, b) => { const x = ver(a), y = ver(b); return (x[0] || 0) - (y[0] || 0) || (x[1] || 0) - (y[1] || 0) || (x[2] || 0) - (y[2] || 0); };
  const published = (list) => (list || []).filter((r) => !r.draft && !r.prerelease).sort((a, b) => cmp(b.tag_name, a.tag_name));
  const mandatory = (body) => /\[mandatory\]/i.test(String(body || ''));
  const notes = (body) => lines(String(body || '').replace(/\[mandatory\]/ig, '').replace(/^#+/gm, ''));
  const isInstaller = (a) => /\.(exe|apk)$/i.test(a.name);
  const safe = (a) => /^https:\/\/github\.com\//.test(a.browser_download_url);
  const asset = (r, ext) => ((r && r.assets) || []).find((a) => a.name.toLowerCase().endsWith(ext) && safe(a));
  const mb = (a) => (a.size / 1048576).toFixed(1) + ' MB';
  const day = (d) => d ? new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '';

  const fetchReleases = async (repo) => {
    const all = [];
    for (let p = 1; p <= 5; p++) { // up to 500 releases, so download totals are complete
      let res;
      try { res = await fetch(api(repo) + '?per_page=100&page=' + p, { headers: { Accept: 'application/vnd.github+json' }, cache: 'no-store' }); }
      catch (e) { throw new Error('Cannot reach GitHub. Check your internet connection.'); }
      if (!res.ok) throw new Error(res.status === 404 ? 'The releases repository was not found, or it is private.' : res.status === 403 || res.status === 429 ? 'GitHub request limit reached. Try again in an hour.' : 'GitHub answered with error ' + res.status + '.');
      const page = await res.json();
      all.push(...page);
      if (page.length < 100) break;
    }
    return all;
  };
  const releases = {}; // repo -> { loading, list, error }
  const load = (repo, force) => {
    if (!validRepo(repo) || (releases[repo] && !force)) return;
    releases[repo] = { loading: true, list: [] };
    fetchReleases(repo).then((list) => { releases[repo] = { list }; }, (e) => { releases[repo] = { list: [], error: e.message }; })
      .then(() => { drawPublic(); if (unlocked && tab === 'Downloads') drawAdmin(); });
  };

  const createRelease = async (repo, token, body) => {
    let res;
    try { res = await fetch(api(repo), { method: 'POST', headers: { Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + token }, body: JSON.stringify(body) }); }
    catch (e) { throw new Error('Cannot reach GitHub.'); }
    const j = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(res.status === 401 ? 'GitHub rejected the token.' : res.status === 403 || res.status === 404 ? 'This token cannot write to that repository.' : res.status === 422 ? 'GitHub refused it. A release for this version may already exist, or the repository is empty.' : j.message || 'GitHub error ' + res.status);
    return j;
  };

  /* ---------- Storefront ---------- */
  const filter = { category: 'All', platform: 'All' };
  const visible = () => get('catalog').filter((a) => !a.hidden);
  const icon = (app) => /^data:image\//.test(app.icon || '') ? h('img', { class: 'icon', src: app.icon, alt: '' }) : h('div', { class: 'icon blank', 'aria-hidden': 'true' }, app.name.charAt(0));
  const badge = (s) => h('span', { class: 'badge' + (s === 'Stable' ? ' stable' : s === 'In Development' ? ' dev' : s === 'Coming Soon' ? ' soon' : '') }, s);

  const downloads = (app) => {
    if (!app.repo) return h('p', { class: 'mut' }, 'No download yet.');
    const s = releases[app.repo];
    if (!s || s.loading) return h('p', { class: 'mut', role: 'status' }, 'Loading the latest release…');
    if (s.error) return h('div', null, h('p', { role: 'alert' }, s.error), h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', on: { click: () => { load(app.repo, true); drawPublic(); } } }, 'Try again'), h('a', { href: releasesPage(app.repo), ...newTab }, 'Open GitHub releases')));
    const r = published(s.list)[0];
    const web = app.platforms.includes('Android Tablet') && !(r && asset(r, '.apk')) && /^https:\/\//.test(app.androidUrl || '') && h('a', { class: 'btn', href: app.androidUrl }, 'Open on Android');
    if (!r) return h('div', null, h('p', { class: 'mut' }, 'The first download is not published yet.'), web);
    const exe = asset(r, '.exe'), apk = asset(r, '.apk');
    return h('div', { class: 'release' },
      h('div', { class: 'row' }, h('b', null, r.tag_name), h('span', { class: 'mut' }, day(r.published_at)), mandatory(r.body) && h('span', { class: 'badge req' }, 'Required update')),
      h('div', { class: 'row', style: 'margin-top:10px' },
        exe && h('a', { class: 'btn pri', href: exe.browser_download_url }, 'Windows · ' + mb(exe)),
        apk && h('a', { class: 'btn pri', href: apk.browser_download_url }, 'Android APK · ' + mb(apk)),
        !exe && !apk && h('span', { class: 'mut' }, 'Installer not uploaded yet.'), web));
  };

  const showDetails = (app) => {
    const dlg = $('details'), s = releases[app.repo] || { list: [] }, all = published(s.list);
    dlg.replaceChildren(...h('div', null,
      h('div', { class: 'title' }, icon(app), h('div', null, h('h3', { id: 'detailsTitle' }, app.name), badge(app.status))),
      h('p', { style: 'margin:12px 0' }, app.tagline),
      app.features.length ? [h('h4', null, 'Features'), bullets(app.features)] : '',
      h('h4', { style: 'margin-top:14px' }, 'System requirements'),
      app.requirements.length ? bullets(app.requirements) : h('p', { class: 'mut' }, 'To be confirmed.'),
      app.platforms.includes('Windows') && all.length ? h('p', { class: 'mut' }, 'Test builds are not code-signed yet. If Windows SmartScreen appears for a file from this page, choose More info, then Run anyway.') : '',
      h('h4', { style: 'margin-top:14px' }, "What's new"),
      s.loading ? h('p', { class: 'mut' }, 'Loading…') : s.error ? h('p', { class: 'mut' }, s.error) : all[0] ? bullets(notes(all[0].body)) : h('p', { class: 'mut' }, 'No releases yet.'),
      all.length ? h('details', { style: 'margin-top:14px' }, h('summary', null, 'Version history / past releases (' + all.length + ')'),
        all.map((r) => h('div', { style: 'margin-top:12px' }, h('b', null, r.tag_name), h('span', { class: 'mut' }, '  ' + day(r.published_at)), bullets(notes(r.body)),
          (r.assets || []).filter((a) => isInstaller(a) && safe(a)).map((a) => h('div', null, h('a', { href: a.browser_download_url }, a.name + ' · ' + mb(a))))))) : '',
      h('div', { class: 'row', style: 'margin-top:18px' }, h('button', { class: 'btn pri', type: 'button', on: { click: () => dlg.close() } }, 'Close'))).childNodes);
    dlg.showModal();
  };

  const chips = (id, key, options, allLabel) => $(id).replaceChildren(...['All', ...options].map((o) =>
    h('button', { class: 'chip', type: 'button', 'aria-pressed': String(filter[key] === o), on: { click: () => { filter[key] = o; drawCatalog(); } } }, o === 'All' ? allLabel : o)));

  function drawCatalog() {
    chips('catFilter', 'category', CATEGORIES, 'All');
    chips('platFilter', 'platform', PLATFORMS, 'All platforms');
    const shown = visible().filter((a) => (filter.category === 'All' || a.category === filter.category) && (filter.platform === 'All' || a.platforms.includes(filter.platform)));
    $('catalog').replaceChildren(...(shown.length ? shown.map((app) => h('article', { class: 'card' },
      h('div', { class: 'title' }, icon(app), h('div', null, h('h3', null, app.name), badge(app.status))),
      h('p', null, app.tagline),
      h('p', { class: 'mut' }, app.category + (app.platforms.length ? ' · ' + app.platforms.join(', ') : '')),
      downloads(app),
      h('div', { class: 'row actions' }, h('button', { class: 'btn', type: 'button', on: { click: () => showDetails(app) } }, 'View Details / Changelog')))) : [h('p', { class: 'mut' }, 'Nothing matches these filters yet.')]));
    const first = visible().find((a) => a.id === 'bliss-pos'), exe = first && asset(published((releases[first.repo] || {}).list)[0], '.exe');
    $('heroDownload').hidden = !first;
    $('heroDownload').setAttribute('href', exe ? exe.browser_download_url : '#software');
  }

  function drawReportOptions() {
    const p = $('rProduct'), v = $('rVersion'), apps = visible().filter((a) => a.status !== 'Coming Soon');
    const keepP = p.value, keepV = v.value;
    p.replaceChildren(...apps.map((a) => h('option', { value: a.id }, a.name)), h('option', { value: 'other' }, 'Other / website'));
    if ([...p.options].some((o) => o.value === keepP)) p.value = keepP;
    const app = apps.find((a) => a.id === p.value);
    v.replaceChildren(...published(app && (releases[app.repo] || {}).list).map((r) => h('option', null, r.tag_name)), h('option', null, 'Not sure'));
    if (keepV !== 'Not sure' && keepP === p.value && [...v.options].some((o) => o.value === keepV)) v.value = keepV;
  }

  function drawPublic() {
    const a = get('announcement');
    $('announce').hidden = !(a.enabled && a.text.trim());
    $('announce').textContent = a.text;
    $('rEmail').hidden = !get('supportEmail');
    $('preview').hidden = !pending().length;
    $('preview').replaceChildren(h('div', { class: 'wrap row' },
      h('b', null, 'Unpublished changes, saved in this browser only. Visitors cannot see them yet.'),
      h('a', { href: '#admin' }, 'Open Admin to export')));
    visible().forEach((app) => load(app.repo));
    drawCatalog();
    drawVideos();
    drawReportOptions();
  }

  const waLink = (num, text) => 'https://wa.me/' + num.replace(/\D/g, '') + '?text=' + encodeURIComponent(text);

  /* ---------- Video tutorials ---------- */
  /* Only YouTube, Vimeo and .mp4 links are accepted. Anything else returns null. */
  const parseVideo = (raw) => {
    const text = String(raw || '').trim();
    if (!text) return null;
    if (/^[\w\-./%]+\.mp4$/i.test(text) && !text.includes('..') && !text.startsWith('/') && !/^(www\.|youtu|vimeo)/i.test(text)) return { type: 'mp4', src: text };
    let u;
    try { u = new URL(/^https?:\/\//i.test(text) ? text : 'https://' + text); } catch (e) { return null; }
    const host = u.hostname.replace(/^(www|m)\./, ''), parts = u.pathname.split('/').filter(Boolean);
    let id = '';
    if (host === 'youtu.be') id = parts[0];
    else if (host === 'youtube.com' || host === 'youtube-nocookie.com') id = ['shorts', 'embed', 'live'].includes(parts[0]) ? parts[1] : u.searchParams.get('v');
    if (id && /^[\w-]{11}$/.test(id)) return { type: 'youtube', src: 'https://www.youtube-nocookie.com/embed/' + id + '?rel=0', thumb: 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg', link: 'https://www.youtube.com/watch?v=' + id, tall: parts[0] === 'shorts' };
    if (host === 'vimeo.com' || host === 'player.vimeo.com') {
      const i = parts.findIndex((x) => /^\d+$/.test(x));
      if (i >= 0) {
        const key = u.searchParams.get('h') || (/^[a-f0-9]+$/i.test(parts[i + 1] || '') ? parts[i + 1] : '');
        return { type: 'vimeo', src: 'https://player.vimeo.com/video/' + parts[i] + (key ? '?h=' + encodeURIComponent(key) : ''), link: 'https://vimeo.com/' + parts[i] + (key ? '/' + key : '') };
      }
    }
    return /\.mp4$/i.test(u.pathname) && u.protocol === 'https:' ? { type: 'mp4', src: u.href } : null;
  };
  const validThumb = (t) => !t || /^https:\/\//i.test(t) || /^[\w\-./%]+\.(png|jpe?g|webp)$/i.test(t);

  let videoFilter = 'All Videos';
  const videosShown = () => get('tutorials').filter((v) => videoFilter === 'All Videos' || v.topic === videoFilter || v.product === videoFilter);

  const thumb = (v) => {
    const info = parseVideo(v.url), src = (validThumb(v.thumbnail) && v.thumbnail) || (info && info.thumb);
    const img = src ? h('img', { src, alt: '', loading: 'lazy', on: { error: (e) => e.target.remove() } }) : '';
    return h('span', { class: 'thumb' }, img, h('span', { class: 'play', 'aria-hidden': 'true' }), h('span', { class: 'time' }, info ? v.duration : 'Coming soon'));
  };

  function drawVideos() {
    const all = get('tutorials'), products = [...new Set(all.map((v) => v.product))];
    const tabs = ['All Videos', ...TOPICS, ...(products.length > 1 ? products : [])];
    if (!tabs.includes(videoFilter)) videoFilter = 'All Videos';
    $('videoFilter').replaceChildren(...tabs.map((t) => h('button', { class: 'chip', type: 'button', 'aria-pressed': String(videoFilter === t), on: { click: () => { videoFilter = t; drawVideos(); } } }, t)));
    const shown = videosShown();
    $('videos').replaceChildren(...(shown.length ? shown.map((v, i) => h('button', { class: 'card video', type: 'button', on: { click: () => play(shown, i) } },
      thumb(v), h('span', { class: 'vbody' }, h('span', { class: 'badge soon' }, v.product), h('strong', null, v.title), h('span', { class: 'mut' }, v.description)))) : [h('p', { class: 'mut' }, 'No videos in this group yet.')]));
  }

  function play(list, i) {
    const v = list[i], info = parseVideo(v.url), dlg = $('player');
    let screen;
    if (!info) screen = h('div', { class: 'screen empty' }, 'This video is not recorded yet. Please check back soon.');
    else if (info.type === 'mp4') screen = h('div', { class: 'screen' }, h('video', { src: info.src, controls: true, playsinline: true, preload: 'metadata' }));
    else screen = h('div', { class: 'screen' + (info.tall ? ' tall' : '') }, h('iframe', { src: info.src, title: v.title, allow: 'fullscreen; picture-in-picture; encrypted-media', allowfullscreen: true, referrerpolicy: 'strict-origin-when-cross-origin' }));
    const nav = (step, label) => h('button', { class: 'btn', type: 'button', disabled: !list[i + step], on: { click: () => play(list, i + step) } }, label);
    dlg.replaceChildren(...h('div', null,
      screen,
      h('h3', { id: 'playerTitle', style: 'margin-top:14px' }, v.title),
      h('p', { class: 'mut' }, v.product + ' · ' + v.topic + ' · ' + (i + 1) + ' of ' + list.length),
      h('p', { style: 'margin:8px 0 14px' }, v.description),
      h('div', { class: 'row' }, nav(-1, 'Previous'), nav(1, 'Next'), h('button', { class: 'btn pri', type: 'button', on: { click: () => dlg.close() } }, 'Close'),
        info && info.link ? h('a', { href: info.link, ...newTab }, 'Watch on ' + (info.type === 'youtube' ? 'YouTube' : 'Vimeo')) : '')).childNodes);
    if (!dlg.open) dlg.showModal();
  }
  $('player').addEventListener('close', () => $('player').replaceChildren()); // stops playback

  /* ---------- Admin ---------- */
  let unlocked = false, tab = 'Downloads', editing = null, pubMsg = '';
  const TABS = ['Downloads', 'Catalog', 'Videos', 'Publisher', 'Banner & Email', 'Security'];

  const exportFile = async (status) => {
    try {
      const res = await fetch('portal.js', { cache: 'no-store' });
      if (!res.ok) throw new Error();
      const src = await res.text();
      const start = '/* CONFIG' + '-START */', end = '/* CONFIG' + '-END */';
      const a = src.indexOf(start), b = src.indexOf(end);
      if (a < 0 || b < a) throw new Error();
      const next = { ...CONFIG };
      Object.keys(EDITABLE).filter((n) => n !== 'tutorials').forEach((n) => { next[n] = get(n); });
      const json = (x) => JSON.stringify(x, null, 2).replace(/\*\//g, '*\\/');
      const out = src.slice(0, a) + start + '\n  const VIDEO_TUTORIALS = ' + json(get('tutorials')) + ';\n  const CONFIG = ' + json(next) + ';\n  ' + src.slice(b);
      const url = URL.createObjectURL(new Blob([out], { type: 'text/javascript' }));
      const link = h('a', { href: url, download: 'portal.js' });
      document.body.append(link); link.click(); link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      status.textContent = 'portal.js downloaded. Upload it to your GitHub Pages repository, replacing the old one.';
    } catch (e) { status.textContent = 'Export works only on the hosted website (or a local web server), not on a file opened from disk.'; }
  };

  const panels = {
    Downloads() {
      const repos = [...new Set(get('catalog').map((a) => a.repo).filter(validRepo))];
      repos.forEach((r) => load(r));
      return [h('p', { class: 'mut' }, 'Live GitHub download counts for .exe and .apk files. These are downloads, not people: repeat downloads and in-app updates are counted. Web app use is not.'),
        h('div', null, h('button', { class: 'btn', type: 'button', on: { click: () => { repos.forEach((r) => load(r, true)); drawAdmin(); drawPublic(); } } }, 'Refresh')),
        get('catalog').filter((a) => validRepo(a.repo)).map((app) => {
          const s = releases[app.repo] || { loading: true, list: [] };
          const rows = [];
          (s.list || []).filter((r) => !r.draft).forEach((r) => (r.assets || []).filter(isInstaller).forEach((a) => rows.push([r.tag_name, a.name, a.download_count || 0])));
          return h('div', { class: 'card' }, h('h3', null, app.name), h('p', { class: 'mut' }, app.repo),
            s.loading ? h('p', null, 'Loading…') : s.error ? h('p', { role: 'alert' }, s.error) : [
              h('div', null, h('span', { class: 'num' }, rows.reduce((t, x) => t + x[2], 0)), h('span', { class: 'mut' }, '  total downloads')),
              rows.length ? h('div', { class: 'scroll' }, h('table', null, h('thead', null, h('tr', null, h('th', null, 'Version'), h('th', null, 'File'), h('th', null, 'Downloads'))),
                h('tbody', null, rows.map((x) => h('tr', null, x.map((c) => h('td', null, c))))))) : h('p', { class: 'mut' }, 'No installers published yet.')]);
        })];
    },

    Catalog() {
      const list = get('catalog');
      const rows = list.map((a) => h('tr', null, h('td', null, h('b', null, a.name), h('div', { class: 'mut' }, a.category + ' · ' + a.status)), h('td', null, a.hidden ? 'Hidden' : 'Visible'),
        h('td', null, h('div', { class: 'row' },
          h('button', { class: 'btn', type: 'button', on: { click: () => { editing = a.id; drawAdmin(); } } }, 'Edit'),
          h('button', { class: 'btn', type: 'button', on: { click: () => { a.hidden = !a.hidden; set('catalog', list); drawAdmin(); } } }, a.hidden ? 'Show' : 'Hide')))));
      const app = editing === 'new' ? { name: '', tagline: '', category: CATEGORIES[0], status: 'Coming Soon', repo: '', platforms: ['Windows'], features: [], requirements: [], androidUrl: '', hidden: false } : list.find((a) => a.id === editing);
      let form = '';
      if (app) {
        const input = (value, extra) => { const el = h('input', { type: 'text', ...extra }); el.value = value || ''; return el; };
        const area = (value) => { const el = h('textarea', { rows: 4 }); el.value = (value || []).join('\n'); return el; };
        const select = (value, options) => { const el = h('select', null, options.map((o) => h('option', null, o))); el.value = value; return el; };
        const name = input(app.name, { maxlength: 60 }), tagline = input(app.tagline, { maxlength: 140 }), repo = input(app.repo, { placeholder: 'owner/repository' }), android = input(app.androidUrl, { placeholder: 'https://…' });
        const category = select(app.category, CATEGORIES), state = select(app.status, STATUSES), features = area(app.features), reqs = area(app.requirements);
        const boxes = PLATFORMS.map((p) => h('input', { type: 'checkbox', value: p, checked: app.platforms.includes(p) }));
        const error = h('p', { role: 'alert' });
        const fail = (t) => { error.textContent = t; };
        form = h('div', { class: 'card form' }, h('h3', null, editing === 'new' ? 'Add software' : 'Edit ' + app.name),
          h('form', { on: { submit: (e) => {
            e.preventDefault();
            if (!name.value.trim()) return fail('Enter a name.');
            if (repo.value.trim() && !validRepo(repo.value.trim())) return fail('Write the repository as owner/name, without https://.');
            if (android.value.trim() && !/^https:\/\//.test(android.value.trim())) return fail('The web app address must start with https://');
            const next = { ...app, id: app.id || 'app-' + Date.now().toString(36), name: name.value.trim(), tagline: tagline.value.trim(), category: category.value, status: state.value, repo: repo.value.trim(), androidUrl: android.value.trim(), platforms: boxes.filter((b) => b.checked).map((b) => b.value), features: lines(features.value), requirements: lines(reqs.value) };
            if (!next.icon) next.icon = '';
            const i = list.findIndex((a) => a.id === next.id);
            if (i < 0) list.push(next); else list[i] = next;
            editing = null; const ok = set('catalog', list); drawAdmin();
            if (!ok) alert('This browser blocked storage. Export portal.js now, before you close the page.');
          } } },
            h('div', { class: 'two' }, h('label', null, 'Name', name), h('label', null, 'Category', category), h('label', null, 'Status', state), h('label', null, 'GitHub repo', repo)),
            h('label', null, 'Tagline', tagline),
            h('div', { class: 'row' }, h('b', null, 'Platforms'), PLATFORMS.map((p, i) => h('label', { class: 'check' }, boxes[i], p))),
            h('label', null, 'Features (one per line)', features), h('label', null, 'System requirements (one per line)', reqs), h('label', null, 'Android web app address (optional)', android),
            error, h('div', { class: 'row' }, h('button', { class: 'btn pri', type: 'submit' }, 'Save'), h('button', { class: 'btn', type: 'button', on: { click: () => { editing = null; drawAdmin(); } } }, 'Cancel'))));
      }
      return [h('div', null, h('button', { class: 'btn pri', type: 'button', on: { click: () => { editing = 'new'; drawAdmin(); } } }, 'Add New Software')),
        form, h('div', { class: 'card scroll' }, h('table', null, h('tbody', null, rows)))];
    },

    Videos() {
      const list = get('tutorials');
      const save = () => { const ok = set('tutorials', list); drawAdmin(); if (!ok) alert('This browser blocked storage. Export portal.js now, before you close the page.'); };
      const move = (i, step) => { [list[i], list[i + step]] = [list[i + step], list[i]]; save(); };
      const btn = (label, fn, off) => h('button', { class: 'btn', type: 'button', disabled: off, on: { click: fn } }, label);
      const rows = list.map((v, i) => h('tr', null, h('td', null, h('b', null, v.title), h('div', { class: 'mut' }, v.product + ' · ' + v.topic + (parseVideo(v.url) ? '' : ' · no video yet'))),
        h('td', null, h('div', { class: 'row' }, btn('↑ Up', () => move(i, -1), i === 0), btn('↓ Down', () => move(i, 1), i === list.length - 1), btn('Preview', () => play(list, i)),
          btn('Edit', () => { editing = v.id; drawAdmin(); }),
          btn('Delete', () => { if (!confirm('Delete "' + v.title + '"?')) return; list.splice(i, 1); editing = null; save(); })))));
      const v = editing === 'new' ? { title: '', product: 'Bliss POS', topic: TOPICS[0], url: '', duration: '', description: '', thumbnail: '' } : list.find((x) => x.id === editing);
      let form = '';
      if (v) {
        const input = (value, extra) => { const el = h('input', { type: 'text', ...extra }); el.value = value || ''; return el; };
        const select = (value, options) => { const el = h('select', null, [...new Set([...options, value])].map((o) => h('option', null, o))); el.value = value; return el; };
        const title = input(v.title, { maxlength: 90 }), url = input(v.url, { placeholder: 'YouTube, Vimeo or .mp4 link' }), duration = input(v.duration, { placeholder: '04:20' }), picture = input(v.thumbnail, { placeholder: 'https://… or images/name.jpg' });
        const product = select(v.product, ['General', ...get('catalog').map((a) => a.name)]), topic = select(v.topic, TOPICS);
        const desc = h('textarea', { rows: 3, maxlength: 240 }); desc.value = v.description || '';
        const found = h('p', { class: 'mut', role: 'status' }), error = h('p', { role: 'alert' });
        const check = () => { const i = parseVideo(url.value); found.textContent = !url.value.trim() ? 'No link: the card will show "Coming soon".' : i ? 'Recognised as ' + { youtube: 'YouTube', vimeo: 'Vimeo', mp4: 'an MP4 file' }[i.type] + '.' : 'This link is not recognised.'; };
        url.addEventListener('input', check); check();
        const fail = (t) => { error.textContent = t; };
        form = h('div', { class: 'card form' }, h('h3', null, editing === 'new' ? 'Add tutorial' : 'Edit tutorial'),
          h('form', { on: { submit: (e) => {
            e.preventDefault();
            if (!title.value.trim()) return fail('Enter a title.');
            if (url.value.trim() && !parseVideo(url.value)) return fail('Use a YouTube, Vimeo or https .mp4 link.');
            if (duration.value.trim() && !/^(\d{1,2}:)?\d{1,2}:[0-5]\d$/.test(duration.value.trim())) return fail('Write the duration like 04:20.');
            if (!validThumb(picture.value.trim())) return fail('The thumbnail must be an https link or an image file in your site.');
            const next = { id: v.id || 'video-' + Date.now().toString(36), title: title.value.trim(), product: product.value, topic: topic.value, url: url.value.trim(), duration: duration.value.trim(), description: desc.value.trim(), thumbnail: picture.value.trim() };
            const i = list.findIndex((x) => x.id === next.id);
            if (i < 0) list.push(next); else list[i] = next;
            editing = null; save();
          } } },
            h('label', null, 'Video title', title),
            h('div', { class: 'two' }, h('label', null, 'Software product', product), h('label', null, 'Topic', topic), h('label', null, 'Duration', duration)),
            h('label', null, 'Video URL', url), found,
            h('label', null, 'Short description', desc), h('label', null, 'Custom thumbnail (optional; YouTube is automatic)', picture),
            error, h('div', { class: 'row' }, h('button', { class: 'btn pri', type: 'submit' }, 'Save'), h('button', { class: 'btn', type: 'button', on: { click: () => { editing = null; drawAdmin(); } } }, 'Cancel'))));
      }
      return [h('div', { class: 'row' }, h('button', { class: 'btn pri', type: 'button', on: { click: () => { editing = 'new'; drawAdmin(); } } }, 'Add Tutorial'), h('a', { href: '#tutorials' }, 'View the public gallery')),
        form, h('div', { class: 'card scroll' }, rows.length ? h('table', null, h('tbody', null, rows)) : h('p', { class: 'mut' }, 'No tutorials yet.'))];
    },

    Publisher() {
      const repos = [...new Set([DEFAULT_REPO, ...get('catalog').map((a) => a.repo).filter(validRepo)])];
      const repo = h('select', null, repos.map((r) => h('option', null, r)));
      const version = h('input', { type: 'text', placeholder: '1.5.0' });
      const text = h('textarea', { rows: 6, placeholder: 'One change per line' });
      const req = h('input', { type: 'checkbox' }), live = h('input', { type: 'checkbox' }), keep = h('input', { type: 'checkbox', checked: true });
      const token = h('input', { type: 'password', autocomplete: 'off', placeholder: read(TOKEN_KEY) ? 'Saved token will be used' : 'github_pat_…' });
      const status = h('p', { role: 'status' }, pubMsg);
      const say = (t) => { pubMsg = t; status.textContent = t; };
      const submit = h('button', { class: 'btn pri', type: 'submit' }, 'Create release');
      return [h('div', { class: 'card form' }, h('h3', null, 'Release Publisher'), h('form', { on: { submit: async (e) => {
        e.preventDefault();
        const v = version.value.trim().replace(/^v/i, ''), body = lines(text.value), key = token.value.trim() || read(TOKEN_KEY);
        if (!/^\d+\.\d+\.\d+$/.test(v)) return say('Enter a version like 1.5.0.');
        if (!body.length) return say('Add at least one release note.');
        const top = published((releases[repo.value] || {}).list)[0];
        if (top && cmp(v, top.tag_name) <= 0) return say('The version must be higher than ' + top.tag_name + '.');
        if (!key) return say('Paste your GitHub token.');
        if (live.checked && !confirm('Publish v' + v + ' now? It will have no installer, so visitors and the app cannot download it until you upload one.')) return;
        submit.disabled = true; say('Sending…');
        try {
          await createRelease(repo.value, key, { tag_name: 'v' + v, name: v, body: body.map((l) => '- ' + l).join('\n') + (req.checked ? '\n\n[mandatory]' : ''), draft: !live.checked });
          if (keep.checked && token.value.trim()) write(TOKEN_KEY, token.value.trim());
          token.value = '';
          say(live.checked ? 'Release v' + v + ' published. Upload its installer on GitHub now.' : 'Draft v' + v + ' created. Upload the installer (for Bliss POS, run "npm run release" on your Windows PC), then publish the draft on GitHub.');
          if (live.checked) load(repo.value, true);
        } catch (err) { say(err.message); }
        submit.disabled = false;
      } } },
        h('div', { class: 'two' }, h('label', null, 'Repository', repo), h('label', null, 'Version tag', version)),
        h('label', null, 'Release notes', text),
        h('label', { class: 'check' }, req, 'Mandatory update'),
        h('label', { class: 'check' }, live, 'Publish immediately (leave off to save a draft)'),
        h('label', null, 'GitHub Personal Access Token', token),
        h('label', { class: 'check' }, keep, 'Remember the token in this browser (only on your own computer)'),
        h('p', { class: 'mut' }, 'Use a fine-grained token limited to your releases repository, with Contents: read and write, and an expiry date. It is never exported.'),
        h('div', { class: 'row' }, submit, h('button', { class: 'btn', type: 'button', on: { click: () => { write(TOKEN_KEY, null); token.placeholder = 'github_pat_…'; say('Saved token removed.'); } } }, 'Forget token'), h('a', { href: releasesPage(DEFAULT_REPO), ...newTab }, 'GitHub releases'))),
        status)];
    },

    'Banner & Email'() {
      const a = get('announcement'), status = h('p', { role: 'status' });
      const on = h('input', { type: 'checkbox', checked: a.enabled });
      const text = h('input', { type: 'text', maxlength: 160 }); text.value = a.text;
      const email = h('input', { type: 'email', class: 'email', placeholder: 'Leave empty to hide the email button' }); email.value = get('supportEmail');
      const done = (ok) => { status.textContent = ok ? 'Saved in this browser. Export portal.js to show visitors.' : 'This browser blocked storage.'; };
      return [h('div', { class: 'card form' }, h('h3', null, 'Top announcement banner'), h('form', { on: { submit: (e) => { e.preventDefault(); done(set('announcement', { enabled: on.checked, text: text.value.trim() })); } } },
        h('label', { class: 'check' }, on, 'Show the banner'), h('label', null, 'Banner text', text), h('div', null, h('button', { class: 'btn pri', type: 'submit' }, 'Save banner')))),
        h('div', { class: 'card form' }, h('h3', null, 'Support email'), h('form', { on: { submit: (e) => { e.preventDefault(); done(set('supportEmail', email.value.trim())); } } },
          h('label', null, 'Shown to visitors as an email report button', email), h('div', null, h('button', { class: 'btn pri', type: 'submit' }, 'Save email')))), status];
    },

    Security() {
      const field = (label) => { const el = h('input', { type: 'password', inputmode: 'numeric', autocomplete: 'off' }); return [el, h('label', null, label, el)]; };
      const [cur, curL] = field('Current PIN'), [a, aL] = field('New PIN'), [b, bL] = field('Confirm New PIN');
      const status = h('p', { role: 'alert' });
      const fail = (t) => { status.textContent = t; };
      return [h('div', { class: 'card form' }, h('h3', null, 'Change Admin PIN'), h('form', { on: { submit: async (e) => {
        e.preventDefault();
        if (await hash(cur.value) !== get('pinHash')) return fail('The current PIN is wrong.');
        if (!/^\d{4,8}$/.test(a.value)) return fail('Use 4 to 8 digits.');
        if (a.value !== b.value) return fail('The new PINs do not match.');
        const ok = set('pinHash', await hash(a.value));
        cur.value = a.value = b.value = ''; fail('');
        alert(ok ? 'PIN changed in this browser. Export and upload portal.js to use it everywhere.' : 'This browser blocked storage, so the PIN lasts only if you export portal.js now.');
      } } }, curL, aL, bL, h('div', null, h('button', { class: 'btn pri', type: 'submit' }, 'Change PIN'))), status,
        h('p', { class: 'mut' }, 'The PIN keeps visitors out of this screen but is not strong security: anyone who reads the site code can get past it. Your GitHub token is what protects your releases. Do not reuse a bank or phone PIN.'))];
    }
  };

  function drawAdmin() {
    const status = h('p', { role: 'status', class: 'mut' });
    const n = pending();
    $('admin').replaceChildren(...h('div', null,
      h('div', { class: 'head' }, h('h2', null, 'Admin dashboard'),
        h('div', { class: 'row' }, TABS.map((t) => h('button', { class: 'chip tab', type: 'button', 'aria-pressed': String(t === tab), on: { click: () => { tab = t; editing = null; drawAdmin(); } } }, t)))),
      h('div', { class: 'row', style: 'margin-bottom:16px' },
        h('button', { class: 'btn pri', type: 'button', on: { click: () => exportFile(status) } }, 'Export Updated portal.js'),
        n.length ? h('button', { class: 'btn', type: 'button', on: { click: () => { if (!confirm('Discard all unpublished changes, including a new PIN?')) return; saved = {}; write(KEY, null); editing = null; drawPublic(); drawAdmin(); } } }, 'Discard changes') : '',
        h('button', { class: 'btn', type: 'button', on: { click: () => { unlocked = false; pubMsg = ''; location.hash = 'home'; } } }, 'Logout / Lock Admin')),
      n.length ? h('p', { class: 'mut' }, 'Waiting to be exported: ' + n.map((x) => EDITABLE[x]).join(', ') + '.') : '',
      status, h('div', { style: 'display:grid;gap:16px;grid-template-columns:minmax(0,1fr)' }, panels[tab]())).childNodes);
  }

  /* ---------- PIN and routing ---------- */
  const dialog = $('pin');
  const hash = async (t) => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t))), (b) => b.toString(16).padStart(2, '0')).join('');
  const route = () => {
    const admin = location.hash === '#admin' || location.hash === '#publisher';
    $('site').hidden = admin && unlocked;
    $('admin').hidden = !(admin && unlocked);
    if ($('details').open) $('details').close();
    if ($('player').open) $('player').close();
    if (admin && unlocked) { drawAdmin(); window.scrollTo(0, 0); }
    else if (admin) { if (!dialog.open) { $('pinInput').value = ''; $('pinError').textContent = ''; dialog.showModal(); } }
    else { if (dialog.open) dialog.close(); const t = location.hash && $(location.hash.slice(1)); if (t) t.scrollIntoView(); }
  };
  const leave = () => { dialog.close(); history.replaceState(null, '', location.pathname + location.search); };
  let wrong = 0;
  $('pinForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const fail = (t) => { $('pinError').textContent = t; };
    if (!window.crypto || !crypto.subtle) return fail('Open the site over https to unlock.');
    if (wrong >= 5) return fail('Too many tries. Reload the page to try again.');
    if (await hash($('pinInput').value) !== get('pinHash')) { wrong++; return fail('Wrong PIN.'); }
    wrong = 0; unlocked = true; dialog.close(); route();
  });
  $('pinCancel').addEventListener('click', leave);
  dialog.addEventListener('cancel', (e) => { e.preventDefault(); leave(); });
  window.addEventListener('hashchange', route);

  /* ---------- Fixed sections ---------- */
  $('hardware').replaceChildren(...CONFIG.hardware.map((r) => h('tr', null, r.map((c) => h('td', null, c)))));
  $('customLinks').replaceChildren(...CONFIG.whatsapp.map(([num, shown]) => h('a', { class: 'btn pri', href: waLink(num, 'Hello Kaey Technologies, I would like custom software for my business. We do: '), ...newTab }, 'WhatsApp ' + shown)));

  $('rProduct').addEventListener('change', drawReportOptions);
  $('report').addEventListener('submit', (e) => {
    e.preventDefault();
    const text = $('rText').value.trim(), via = (e.submitter && e.submitter.value) || 'whatsapp';
    $('rError').textContent = text ? '' : 'Write a short description first.';
    if (!text) return $('rText').focus();
    const p = $('rProduct'), name = p.options[p.selectedIndex].text, type = $('rType').value, version = $('rVersion').value;
    const subject = '[' + type + '] ' + name + ' ' + version;
    const body = 'Software: ' + name + '\nVersion: ' + version + '\nIssue type: ' + type + '\n\n' + text;
    const app = get('catalog').find((a) => a.id === p.value);
    if (via === 'email') location.href = 'mailto:' + get('supportEmail') + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    else if (via === 'github') openTab('https://github.com/' + (app && validRepo(app.repo) ? app.repo : DEFAULT_REPO) + '/issues/new?title=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body));
    else openTab(waLink(CONFIG.whatsapp[0][0], '*Kaey Technologies tester report*\n' + body));
  });

  /* ---------- Mobile menu ---------- */
  const menu = $('menu'), burger = document.querySelector('.burger');
  const setMenu = (open) => { menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', String(open)); };
  burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  document.addEventListener('click', (e) => { if (!e.target.closest('header')) setMenu(false); });

  $('year').textContent = new Date().getFullYear();
  drawPublic();
  route();
})();
