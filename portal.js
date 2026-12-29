/* Kaey Technologies software portal. One file, used by the website (live GitHub)
   and by the Bliss POS design preview (mock release server). */
/* KAEY-START */
const KaeyPortal = (() => {
  const OWNER = 'abelkaey-hue', REPO = 'bliss-pos-releases';
  const API = 'https://api.github.com/repos/' + OWNER + '/' + REPO + '/releases';
  const PAGE = 'https://github.com/' + OWNER + '/' + REPO + '/releases';
  const KEY = 'kaey-mock-releases-v1';
  let memory = null;

  const ver = (v) => String(v || '').replace(/^v/i, '').split('.').map((n) => parseInt(n, 10) || 0);
  const cmp = (a, b) => { const x = ver(a), y = ver(b); return (x[0] || 0) - (y[0] || 0) || (x[1] || 0) - (y[1] || 0) || (x[2] || 0) - (y[2] || 0); };
  const latest = (list) => (list || []).filter((r) => !r.draft && !r.prerelease).sort((a, b) => cmp(b.tag_name, a.tag_name))[0] || null;
  const mandatory = (body) => /\[mandatory\]/i.test(String(body || ''));
  /* Release notes arrive as Markdown (GitHub API) or HTML (electron-updater). Show plain lines. */
  const notes = (body) => String(body || '').replace(/<\/(li|p|h\d)>|<br\s*\/?>/gi, '\n').replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#39;/g, "'").replace(/&quot;/g, '"')
    .split(/\r?\n/).map((l) => l.replace(/^\s*(?:[-*•]|#+)\s*/, '').replace(/\[mandatory\]/ig, '').trim()).filter(Boolean);

  const mockAssets = (v) => [['Bliss-POS-Setup-' + v + '.exe', 88710000], ['Bliss-POS-' + v + '.dmg', 104200000], ['Bliss-POS-' + v + '.AppImage', 112400000], ['latest.yml', 420]]
    .map(([name, size]) => ({ name, size, browser_download_url: '' }));
  const mockList = () => { try { const x = JSON.parse(localStorage.getItem(KEY)); if (Array.isArray(x)) return x; } catch (e) {} return memory || []; };
  const mockSave = (list) => { memory = list; try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {} };
  const mockPublish = (r) => { const tag = 'v' + r.version; mockSave([{ tag_name: tag, name: tag, body: r.body, draft: false, prerelease: false, published_at: new Date().toISOString(), assets: mockAssets(r.version) }].concat(mockList().filter((x) => x.tag_name !== tag))); };

  const liveList = async () => {
    const res = await fetch(API + '?per_page=20', { headers: { Accept: 'application/vnd.github+json' }, cache: 'no-store' });
    if (!res.ok) throw new Error(res.status === 404 ? 'The releases repository was not found, or it is private.' : res.status === 403 ? 'GitHub request limit reached. Try again in an hour.' : 'GitHub answered with error ' + res.status + '.');
    return res.json();
  };
  const githubDraft = async (token, r) => {
    const res = await fetch(API, { method: 'POST', headers: { Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + token }, body: JSON.stringify({ tag_name: 'v' + r.version, name: r.version, body: r.body, draft: true }) });
    const j = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(res.status === 401 ? 'GitHub rejected the token.' : res.status === 403 || res.status === 404 ? 'This token cannot write to the releases repository.' : res.status === 422 ? 'GitHub refused it. A release for this version may already exist, or the repository is empty.' : j.message || 'GitHub error ' + res.status);
    return j;
  };

  const CSS = `.kp{font:15px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#10222e;background:#f3f6f8;min-height:100%;text-align:left}
.kp *{box-sizing:border-box}.kp-top{background:#132a3a;color:#fff;padding:16px 20px;display:flex;gap:12px;align-items:center;flex-wrap:wrap}.kp-top b{font-size:19px;margin-right:auto}
.kp button,.kp a.kp-btn{font:600 14px system-ui,sans-serif;border-radius:10px;border:1px solid #c5d2da;background:#fff;color:#10222e;padding:10px 16px;cursor:pointer;text-decoration:none;display:inline-block;min-height:42px}
.kp button.on,.kp a.pri,.kp button.pri{background:#0e7c86;border-color:#0e7c86;color:#fff}.kp button[disabled],.kp .off{opacity:.5;cursor:default}
.kp-main{max-width:980px;margin:0 auto;padding:20px;display:grid;gap:16px}.kp-grid{display:grid;gap:16px;grid-template-columns:repeat(auto-fit,minmax(250px,1fr))}
.kp-card{background:#fff;border:1px solid #dbe4ea;border-radius:16px;padding:20px;display:grid;gap:10px;align-content:start}.kp-wide{grid-column:1/-1}
.kp-card h2,.kp-card h3{margin:0}.kp-mut{color:#5b707d;font-size:13px}.kp-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.kp-tag{background:#e3f4f5;color:#0a5f67;border-radius:999px;padding:2px 10px;font-size:12px;font-weight:700}.kp-tag.req{background:#fde8e8;color:#a31621}
.kp ul{margin:0;padding-left:18px}.kp label{display:grid;gap:5px;font-weight:600;font-size:13px}.kp input[type=text],.kp input[type=password],.kp select,.kp textarea{font:15px system-ui,sans-serif;padding:10px;border:1px solid #c5d2da;border-radius:10px;width:100%;background:#fff;color:#10222e}
.kp label.kp-check{display:flex;gap:8px;align-items:center}`;

  const h = (tag, props, ...kids) => {
    const el = document.createElement(tag);
    Object.entries(props || {}).forEach(([k, v]) => { if (k === 'on') Object.entries(v).forEach(([e, f]) => el.addEventListener(e, f)); else if (v !== false && v != null) el.setAttribute(k, v === true ? '' : v); });
    kids.flat(Infinity).forEach((c) => { if (c != null && c !== false) el.append(c.nodeType ? c : document.createTextNode(String(c))); });
    return el;
  };
  const day = (d) => d ? new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Not published';

  /* opts: { mode: 'preview' | 'live', close: fn } */
  function mount(root, opts) {
    const preview = opts.mode === 'preview';
    let tab = 'apps', list = preview ? mockList() : [], error = '', loading = !preview, msg = '';
    const draft = { version: '', notes: '', required: false, target: preview ? 'mock' : 'github' };

    const load = () => { if (preview) { list = mockList(); return draw(); } loading = true; draw(); liveList().then((l) => { list = l; error = ''; }).catch((e) => { error = e instanceof TypeError ? 'Cannot reach GitHub. Check your internet connection.' : e.message; }).finally(() => { loading = false; draw(); }); };

    const download = (r, ext, label) => {
      const a = r && (r.assets || []).find((x) => x.name.toLowerCase().endsWith(ext));
      if (!a) return h('button', { disabled: true }, label + ' · not available');
      const size = ' · ' + Math.round(a.size / 1e6) + ' MB';
      if (/^https:\/\/github\.com\//.test(a.browser_download_url)) return h('a', { class: 'kp-btn' + (ext === '.exe' ? ' pri' : ''), href: a.browser_download_url }, label + size);
      return h('button', { class: ext === '.exe' ? 'pri' : '', on: { click: () => { msg = 'Preview only: ' + a.name + ' is a sample entry, so nothing is downloaded.'; draw(); } } }, label + size);
    };
    const noteList = (r) => h('ul', null, notes(r.body).map((t) => h('li', null, t)));

    const apps = () => {
      const r = latest(list), older = list.filter((x) => !x.draft && x !== r).sort((a, b) => cmp(b.tag_name, a.tag_name)).slice(0, 5);
      return [h('div', { class: 'kp-grid' },
        h('div', { class: 'kp-card kp-wide' },
          h('div', { class: 'kp-row' }, h('h2', null, 'Bliss POS'), r && h('span', { class: 'kp-tag' }, r.tag_name), r && mandatory(r.body) && h('span', { class: 'kp-tag req' }, 'Required update')),
          h('div', null, 'Multi-department point of sale that keeps working without internet.'),
          loading ? h('div', { class: 'kp-mut' }, 'Loading the latest release…') : error ? h('div', { role: 'alert' }, error, ' ', h('button', { on: { click: load } }, 'Try again'))
            : !r ? h('div', { class: 'kp-mut' }, preview ? 'Nothing published on the mock server yet. Open Publisher to publish one.' : 'No release has been published yet.')
              : [h('div', { class: 'kp-mut' }, 'Released ' + day(r.published_at)), h('b', null, "What's new"), noteList(r),
                h('div', { class: 'kp-row' }, download(r, '.exe', 'Windows installer'), download(r, '.dmg', 'macOS'), download(r, '.appimage', 'Linux AppImage'), download(r, '.deb', 'Linux .deb')),
                h('div', { class: 'kp-mut' }, 'Android tablets use the web app, which updates itself.')],
          !preview && h('a', { href: PAGE, target: '_blank', rel: 'noopener' }, 'All releases on GitHub')),
        ['Next Kaey app', 'More from Kaey'].map((n) => h('div', { class: 'kp-card' }, h('h3', null, n), h('span', { class: 'kp-tag' }, 'Coming soon'), h('div', { class: 'kp-mut' }, 'Space reserved for future Kaey Technologies software.')))),
      older.length ? h('div', { class: 'kp-card' }, h('h3', null, 'Earlier versions'), older.map((x) => h('div', null, h('b', null, x.tag_name), h('span', { class: 'kp-mut' }, '  ' + day(x.published_at)), noteList(x)))) : null];
    };

    const publisher = () => {
      const top = latest(list);
      const version = h('input', { type: 'text', value: draft.version, placeholder: '1.5.0', on: { input: (e) => { draft.version = e.target.value.trim(); } } });
      const text = h('textarea', { rows: 5, placeholder: 'One change per line', on: { input: (e) => { draft.notes = e.target.value; } } }); text.value = draft.notes;
      const req = h('input', { type: 'checkbox', checked: draft.required, on: { change: (e) => { draft.required = e.target.checked; } } });
      const target = h('select', { on: { change: (e) => { draft.target = e.target.value; msg = ''; draw(); } } }, h('option', { value: 'mock' }, 'Mock release server (testing)'), h('option', { value: 'github' }, 'GitHub draft release'));
      target.value = draft.target;
      const token = h('input', { type: 'password', autocomplete: 'off', placeholder: 'github_pat_…' });
      const go = async () => {
        const v = draft.version.replace(/^v/i, ''), lines = draft.notes.split('\n').map((l) => l.trim()).filter(Boolean);
        const floor = draft.target === 'mock' && opts.floor ? opts.floor() : null;
        if (!/^\d+\.\d+\.\d+$/.test(v)) msg = 'Enter a version like 1.5.0.';
        else if (!lines.length) msg = 'Add at least one release note.';
        else if (top && cmp(v, top.tag_name) <= 0) msg = 'The version must be higher than ' + top.tag_name + '.';
        else if (floor && cmp(v, floor) <= 0) msg = 'Bliss POS already runs ' + floor + '. Use a higher version.';
        else {
          const rel = { version: v, body: lines.map((l) => '- ' + l.replace(/^[-*•]\s*/, '')).join('\n') + (draft.required ? '\n\n[mandatory]' : '') };
          if (draft.target === 'mock') { mockPublish(rel); list = preview ? mockList() : list; msg = 'Published v' + v + ' to the mock server.' + (preview ? ' Close the portal and Bliss POS will find it.' : ''); draft.version = ''; draft.notes = ''; draft.required = false; }
          else if (preview) msg = 'The preview cannot reach GitHub. Use the hosted website to create a real draft.';
          else if (!token.value) msg = 'Paste your GitHub token.';
          else {
            msg = 'Creating the draft…'; const t = token.value; draw();
            try { await githubDraft(t, rel); msg = 'Draft v' + v + ' created. Now run "npm run release" on your Windows PC to upload the installer, then publish the draft on GitHub.'; load(); } catch (e) { msg = e.message; }
          }
        }
        draw();
      };
      return h('div', { class: 'kp-card' }, h('h2', null, 'Publish a release'),
        h('div', { class: 'kp-mut' }, 'Latest: ' + (top ? top.tag_name : 'none')),
        h('label', null, 'Publish to', target), h('label', null, 'Version number', version), h('label', null, 'Release notes', text),
        h('label', { class: 'kp-check' }, req, 'Mandatory update'),
        draft.target === 'github' && h('label', null, 'GitHub token (fine-grained, Contents: read and write). Not saved.', token),
        h('div', null, h('button', { class: 'pri', on: { click: go } }, draft.target === 'mock' ? 'Publish to mock server' : 'Create GitHub draft')),
        msg && h('div', { role: 'status' }, msg));
    };

    function draw() {
      const nav = (id, name) => h('button', { class: tab === id ? 'on' : '', on: { click: () => { tab = id; msg = ''; draw(); } } }, name);
      root.replaceChildren(h('style', null, CSS), h('div', { class: 'kp' },
        h('div', { class: 'kp-top' }, h('b', null, 'Kaey Technologies'), nav('apps', 'Software'), nav('pub', 'Publisher'), opts.close && h('button', { on: { click: opts.close } }, 'Back to Bliss POS')),
        h('div', { class: 'kp-main' }, tab === 'apps' ? [apps(), msg && h('div', { role: 'status' }, msg)] : publisher())));
    }
    load();
  }
  return { mount, mockList, latest, cmp, notes, mandatory, liveList, OWNER, REPO };
})();
/* KAEY-END */
