/* Kaey Technologies website. Edit the four settings blocks below; the rest rarely needs changes. */
(() => {
  'use strict';

  /* 1. SOFTWARE: copy one block to add a product.
     status: 'Public Beta' | 'In Development' | 'Coming Soon'
     repo: 'owner/name' of its public releases repository, or '' if it has none yet. */
  const SOFTWARE_CATALOG = [
    {
      id: 'bliss-pos',
      name: 'Bliss POS',
      icon: 'data:image/png;base64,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',
      tagline: 'Point of sale for shops with more than one department.',
      status: 'Public Beta',
      features: ['Keeps selling without internet', 'Several departments in one till', 'Sell by item or by weight', 'Stock control and Z-Reports', 'Staff roles with PINs'],
      platforms: ['Windows Desktop', 'Android Tablet'],
      repo: 'abelkaey-hue/bliss-pos-releases',
      androidUrl: '' // Paste the address of the Bliss POS web app here to show an "Open on Android" button.
    },
    {
      id: 'next',
      name: 'Next Kaey app',
      icon: '',
      tagline: 'More business software from Kaey Technologies.',
      status: 'Coming Soon',
      features: [],
      platforms: [],
      repo: ''
    }
  ];

  /* 2. ROADMAP */
  const ROADMAP = [
    { when: 'Now', title: 'Public testing', text: 'Bliss POS is free to try. We fix what testers report.', now: true },
    { when: 'Next', title: 'Smoother Windows install', text: 'Code signing, so Windows shows fewer warnings.' },
    { when: 'Planned', title: 'Online database', text: 'Shared data between tills and tablets.' },
    { when: 'Later', title: 'More software', text: 'New Kaey apps will appear in the Software list.' }
  ];

  /* 3. SUPPORT. Add your email address to show an email card. */
  const SUPPORT = {
    whatsapp: [['+260964347975', '+260 964 347 975'], ['+260978910667', '+260 978 910 667']],
    email: 'abelkaey@gmail.com',
    issues: 'https://github.com/abelkaey-hue/bliss-pos-releases/issues/new'
  };

  /* 4. PUBLISHER PIN, stored as a SHA-256 fingerprint. To change it, see README.md.
     The PIN only hides the form. Publishing is protected by your GitHub token. */
  const PIN_HASH = '0a4e3e70597a358b9447fa8a647aadf5b76dde95c8e4ab02e5f8cee6caa1cd28';

  /* ---------- GitHub Releases ---------- */
  const PUBLISH_REPO = 'abelkaey-hue/bliss-pos-releases';
  const api = (repo) => 'https://api.github.com/repos/' + repo + '/releases';
  const page = (repo) => 'https://github.com/' + repo + '/releases';

  const ver = (v) => String(v || '').replace(/^v/i, '').split('.').map((n) => parseInt(n, 10) || 0);
  const cmp = (a, b) => { const x = ver(a), y = ver(b); return (x[0] || 0) - (y[0] || 0) || (x[1] || 0) - (y[1] || 0) || (x[2] || 0) - (y[2] || 0); };
  const published = (list) => (list || []).filter((r) => !r.draft && !r.prerelease).sort((a, b) => cmp(b.tag_name, a.tag_name));
  const mandatory = (body) => /\[mandatory\]/i.test(String(body || ''));
  const notes = (body) => String(body || '').split(/\r?\n/).map((l) => l.replace(/^\s*(?:[-*•]|#+)\s*/, '').replace(/\[mandatory\]/ig, '').trim()).filter(Boolean);

  const liveList = async (repo) => {
    let res;
    try { res = await fetch(api(repo) + '?per_page=20', { headers: { Accept: 'application/vnd.github+json' }, cache: 'no-store' }); }
    catch (e) { throw new Error('Cannot reach GitHub. Check your internet connection.'); }
    if (!res.ok) throw new Error(res.status === 404 ? 'The releases repository was not found, or it is private.' : res.status === 403 || res.status === 429 ? 'GitHub request limit reached. Try again in an hour.' : 'GitHub answered with error ' + res.status + '.');
    return res.json();
  };
  const githubDraft = async (token, r) => {
    const res = await fetch(api(PUBLISH_REPO), { method: 'POST', headers: { Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + token }, body: JSON.stringify({ tag_name: 'v' + r.version, name: r.version, body: r.body, draft: true }) });
    const j = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(res.status === 401 ? 'GitHub rejected the token.' : res.status === 403 || res.status === 404 ? 'This token cannot write to the releases repository.' : res.status === 422 ? 'GitHub refused it. A release for this version may already exist, or the repository is empty.' : j.message || 'GitHub error ' + res.status);
    return j;
  };

  /* ---------- Page building ---------- */
  const $ = (id) => document.getElementById(id);
  const h = (tag, props, ...kids) => {
    const el = document.createElement(tag);
    Object.entries(props || {}).forEach(([k, v]) => { if (k === 'on') Object.entries(v).forEach(([e, f]) => el.addEventListener(e, f)); else if (v !== false && v != null) el.setAttribute(k, v === true ? '' : v); });
    kids.flat(Infinity).forEach((c) => { if (c != null && c !== false && c !== '') el.append(c.nodeType ? c : document.createTextNode(String(c))); });
    return el;
  };
  const day = (d) => d ? new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
  const badge = (s) => h('span', { class: 'badge' + (s === 'In Development' ? ' dev' : s === 'Coming Soon' ? ' soon' : '') }, s);
  const bullets = (items) => h('ul', null, items.map((t) => h('li', null, t)));
  const asset = (r, ext) => ((r && r.assets) || []).find((a) => a.name.toLowerCase().endsWith(ext) && /^https:\/\/github\.com\//.test(a.browser_download_url));
  const size = (a) => ' · ' + Math.round(a.size / 1e6) + ' MB';

  const releases = {}; // repo -> { loading, list, error }
  const load = (repo) => {
    releases[repo] = { loading: true, list: [] };
    drawCatalog();
    liveList(repo).then((list) => { releases[repo] = { list }; }, (e) => { releases[repo] = { list: [], error: e.message }; }).then(drawCatalog);
  };

  const releaseBox = (app) => {
    const s = releases[app.repo];
    const android = app.platforms.includes('Android Tablet') && (/^https:\/\//.test(app.androidUrl || '')
      ? h('a', { class: 'btn', href: app.androidUrl }, 'Open on Android')
      : h('p', { class: 'mut' }, 'Android tablets use the web app. Message us on WhatsApp for the link.'));
    if (!s || s.loading) return h('div', { class: 'release', role: 'status' }, 'Loading the latest release…');
    if (s.error) return h('div', { class: 'release' }, h('p', { role: 'alert' }, s.error), h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', on: { click: () => load(app.repo) } }, 'Try again'), h('a', { href: page(app.repo) }, 'Open GitHub releases')), android);
    const all = published(s.list), r = all[0];
    if (!r) return h('div', { class: 'release' }, h('p', null, 'The first download is not published yet. Check back soon.'), android);
    const exe = asset(r, '.exe');
    const extras = [['.dmg', 'macOS'], ['.appimage', 'Linux AppImage']].map(([ext, label]) => { const a = asset(r, ext); return a && h('a', { class: 'btn', href: a.browser_download_url }, label + size(a)); });
    return h('div', { class: 'release' },
      h('div', { class: 'row' }, h('b', null, 'Latest version ' + r.tag_name), h('span', { class: 'mut' }, day(r.published_at)), mandatory(r.body) && h('span', { class: 'badge req' }, 'Required update')),
      notes(r.body).length ? [h('h4', { style: 'margin-top:10px' }, "What's new"), bullets(notes(r.body).slice(0, 4))] : null,
      h('div', { class: 'row', style: 'margin-top:12px' },
        exe ? h('a', { class: 'btn pri', href: exe.browser_download_url }, 'Download for Windows' + size(exe)) : h('button', { class: 'btn', type: 'button', disabled: true }, 'Windows installer not available yet'),
        extras),
      exe && h('p', { class: 'mut', style: 'margin-top:8px' }, 'Test builds are not code-signed yet. If Windows SmartScreen appears, choose More info, then Run anyway. Only do this for files downloaded from this page.'),
      android,
      notes(r.body).length > 4 || all.length > 1 ? h('details', { style: 'margin-top:10px' }, h('summary', null, 'Full changelog and earlier versions'),
        all.slice(0, 6).map((x) => h('div', { style: 'margin-top:10px' }, h('b', null, x.tag_name), h('span', { class: 'mut' }, '  ' + day(x.published_at)), bullets(notes(x.body))))) : null);
  };

  function drawCatalog() {
    $('catalog').replaceChildren(...SOFTWARE_CATALOG.map((app) => h('article', { class: 'card' + (app.repo ? ' wide' : ''), id: 'app-' + app.id },
      h('div', { class: 'title' },
        app.icon ? h('img', { class: 'icon', src: app.icon, alt: '' }) : h('div', { class: 'icon blank', 'aria-hidden': 'true' }, app.name.charAt(0)),
        h('div', null, h('h3', null, app.name), badge(app.status))),
      h('p', null, app.tagline),
      h('div', { class: app.repo ? 'split' : '' },
        app.features.length || app.platforms.length ? h('div', null,
          app.features.length ? [h('h4', null, 'Highlights'), bullets(app.features)] : null,
          app.platforms.length ? [h('h4', null, 'Platforms'), h('div', { class: 'row' }, app.platforms.map((p) => h('span', { class: 'badge soon' }, p)))] : null) : null,
        app.repo ? h('div', null, releaseBox(app)) : null))));

    /* Point the hero button straight at the newest Windows installer when there is one. */
    const first = SOFTWARE_CATALOG[0], exe = asset(published((releases[first.repo] || {}).list)[0], '.exe');
    $('heroDownload').setAttribute('href', exe ? exe.browser_download_url : '#app-' + first.id);
  }

  $('steps').replaceChildren(...ROADMAP.map((s) => h('div', { class: 'card step' + (s.now ? ' now' : '') }, h('span', { class: 'mut' }, s.when), h('h3', null, s.title), h('p', null, s.text))));

  const ext = { target: '_blank', rel: 'noopener' };
  $('contacts').replaceChildren(...[
    SUPPORT.whatsapp.map(([num, shown], i) => h('div', { class: 'card' }, h('h3', null, 'WhatsApp ' + (i + 1)), h('p', null, shown),
      h('a', { class: 'btn pri', href: 'https://wa.me/' + num.replace(/\D/g, '') + '?text=' + encodeURIComponent('Hello Kaey Technologies, I am testing Bliss POS. '), ...ext }, 'Chat on WhatsApp'))),
    h('div', { class: 'card' }, h('h3', null, 'Bug or feature request'), h('p', null, 'Opens a GitHub issue. It is public and needs a free account.'),
      h('a', { class: 'btn', href: SUPPORT.issues + '?title=' + encodeURIComponent('[Tester] ') + '&body=' + encodeURIComponent('Version:\nDevice:\nWhat I did:\nWhat I expected:\nWhat happened:\n\nPlease do not include customer details.'), ...ext }, 'Open an issue')),
    SUPPORT.email ? h('div', { class: 'card' }, h('h3', null, 'Email'), h('p', null, SUPPORT.email), h('a', { class: 'btn', href: 'mailto:' + SUPPORT.email + '?subject=' + encodeURIComponent('Bliss POS feedback') }, 'Send email')) : []
  ].flat());

  /* ---------- Publisher, behind the PIN ---------- */
  let unlocked = false, msg = '';
  const draft = { version: '', notes: '', required: false };

  function drawPublisher() {
    const top = published((releases[PUBLISH_REPO] || {}).list)[0];
    const version = h('input', { type: 'text', placeholder: '1.5.0', on: { input: (e) => { draft.version = e.target.value.trim(); } } }); version.value = draft.version;
    const text = h('textarea', { rows: 5, placeholder: 'One change per line', on: { input: (e) => { draft.notes = e.target.value; } } }); text.value = draft.notes;
    const req = h('input', { type: 'checkbox', checked: draft.required, on: { change: (e) => { draft.required = e.target.checked; } } });
    const token = h('input', { type: 'password', autocomplete: 'off', placeholder: 'github_pat_…' });
    const status = h('p', { role: 'status' }, msg);
    const submit = h('button', { class: 'btn pri', type: 'submit' }, 'Create GitHub draft');
    const send = async (e) => {
      e.preventDefault();
      const v = draft.version.replace(/^v/i, ''), lines = draft.notes.split('\n').map((l) => l.trim()).filter(Boolean);
      const say = (t) => { msg = t; status.textContent = t; };
      if (!/^\d+\.\d+\.\d+$/.test(v)) return say('Enter a version like 1.5.0.');
      if (!lines.length) return say('Add at least one release note.');
      if (top && cmp(v, top.tag_name) <= 0) return say('The version must be higher than ' + top.tag_name + '.');
      if (!token.value) return say('Paste your GitHub token.');
      submit.disabled = true; say('Creating the draft…');
      try {
        await githubDraft(token.value, { version: v, body: lines.map((l) => '- ' + l.replace(/^[-*•]\s*/, '')).join('\n') + (draft.required ? '\n\n[mandatory]' : '') });
        token.value = '';
        say('Draft v' + v + ' created. Run "npm run release" on your Windows PC to upload the installer, then publish the draft on GitHub.');
      } catch (err) { say(err instanceof TypeError ? 'Cannot reach GitHub.' : err.message); }
      submit.disabled = false;
    };
    $('publisher').replaceChildren(
      h('div', { class: 'head' }, h('h2', null, 'Publish a release'), h('p', { class: 'mut' }, 'Latest published: ' + (top ? top.tag_name : 'none'))),
      h('div', { class: 'card', style: 'max-width:620px' }, h('form', { on: { submit: send } },
        h('label', null, 'Version number', version), h('label', null, 'Release notes', text),
        h('label', { class: 'check' }, req, 'Mandatory update'),
        h('label', null, 'GitHub token (fine-grained, Contents: read and write). Not saved.', token),
        h('div', { class: 'row' }, submit, h('a', { class: 'btn', href: '#home', on: { click: () => { unlocked = false; msg = ''; } } }, 'Lock and leave'), h('a', { href: page(PUBLISH_REPO), ...ext }, 'GitHub releases'))),
        status));
  }

  const dialog = $('pin');
  const route = () => {
    const admin = location.hash === '#publisher';
    $('site').hidden = admin && unlocked;
    $('publisher').hidden = !(admin && unlocked);
    if (admin && unlocked) { drawPublisher(); window.scrollTo(0, 0); }
    else if (admin && !dialog.open) { $('pinInput').value = ''; $('pinError').textContent = ''; dialog.showModal(); }
    else if (!admin && dialog.open) dialog.close();
  };
  const sha256 = async (t) => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t))), (b) => b.toString(16).padStart(2, '0')).join('');
  const leave = () => { dialog.close(); history.replaceState(null, '', location.pathname + location.search); };
  $('pinForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!window.crypto || !crypto.subtle) { $('pinError').textContent = 'Open the site over https to unlock.'; return; }
    if (await sha256($('pinInput').value) !== PIN_HASH) { $('pinError').textContent = 'Wrong PIN.'; return; }
    unlocked = true; dialog.close(); route();
  });
  $('pinCancel').addEventListener('click', leave);
  dialog.addEventListener('cancel', (e) => { e.preventDefault(); leave(); });
  window.addEventListener('hashchange', route);

  /* ---------- Mobile menu ---------- */
  const menu = $('menu'), burger = document.querySelector('.burger');
  const setMenu = (open) => { menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', String(open)); };
  burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  document.addEventListener('click', (e) => { if (!e.target.closest('header')) setMenu(false); });

  $('year').textContent = new Date().getFullYear();
  [...new Set(SOFTWARE_CATALOG.map((a) => a.repo).filter(Boolean))].forEach(load);
  route();
})();
