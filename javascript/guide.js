/* Portfolio guide (2026): shows visitors which pages Kok Jun Qi built in this team project.
 * Same design as the MusterGo / SGEN demo guides. A pill button + a panel; opens once on the first visit.
 * "mine" pages get big cards; teammates' pages are chips. The pill says "★ My work" on my pages. */
(function () {
  var root = new URL('../', document.currentScript.src); // site root (this file lives in /javascript/)
  var KEY = 'ccs_guide_v1';
  var ROLE = '<strong>I built:</strong> the home page, About Us and the 6 event pages. (Co-lead developer.)';
  var STEPS = [
    { mine: true, icon: '🏠', label: 'Home page', path: 'index.html', hint: 'Banner, featured events, how to join' },
    { mine: true, icon: '📸', label: 'Event pages', path: 'eventpage/Event_NDP.html', hint: '6 pages, e.g. NDP Motivator' },
    { mine: true, icon: '👥', label: 'About Us', path: 'Aboutus.html', hint: 'Mission, values, co-founders' },
    { icon: '📅', label: 'Events & schedule', path: 'Event.html', hint: "A teammate's page" },
    { icon: '✉️', label: 'Contact form', path: 'Contactus.html', hint: "A teammate's page" },
    { icon: '📝', label: 'Sign up', path: 'SignUp.html', hint: "A teammate's page" },
  ];
  var here = location.pathname.slice(root.pathname.length) || 'index.html';
  var onMine = here === '' || here === 'index.html' || here === 'Aboutus.html' || here.indexOf('eventpage/') === 0;

  var CSS = '' +
    '.cg-pill{position:fixed;z-index:99998;left:50%;transform:translateX(-50%);bottom:14px;display:flex;gap:7px;align-items:center;background:#111827;color:#fff;border:0;border-radius:999px;padding:10px 16px;font:600 13px/1 system-ui,-apple-system,"Segoe UI",sans-serif;cursor:pointer;box-shadow:0 8px 22px rgba(0,0,0,.3)}' +
    '.cg-pill b{color:#22d3ee}.cg-pill.cg-mine{background:linear-gradient(110deg,#6d5cff,#0ea5c6)}.cg-pill.cg-mine b{color:#fff}' +
    '.cg-back{position:fixed;inset:0;z-index:99999;background:rgba(5,6,12,.62);backdrop-filter:blur(3px);display:flex;align-items:center;justify-content:center;padding:20px}' +
    '.cg-panel{box-sizing:border-box;width:min(820px,100%);max-height:calc(100vh - 40px);overflow:auto;background:#0f1120;color:#e8e9f3;border:1px solid rgba(255,255,255,.1);border-radius:22px;padding:30px 32px 24px;font:15px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif;text-align:left;box-shadow:0 30px 80px rgba(0,0,0,.55)}' +
    '.cg-panel *{box-sizing:border-box}' +
    '.cg-row{display:flex;justify-content:space-between;align-items:flex-start;gap:16px}' +
    '.cg-kicker{margin:0 0 8px;font:700 11px/1 ui-monospace,monospace;letter-spacing:.12em;text-transform:uppercase;color:#22d3ee}' +
    '.cg-panel h2{margin:0 0 6px;font:800 30px/1.15 system-ui,sans-serif;color:#fff;letter-spacing:-.02em}' +
    '.cg-intro{margin:0;color:#b9bbd3;font-size:16px}' +
    '.cg-x{flex:none;width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,255,255,.12);background:transparent;color:#c4c6dc;font-size:20px;cursor:pointer;padding:0}' +
    '.cg-x:hover{background:rgba(255,255,255,.08);color:#fff}' +
    '.cg-role{display:flex;align-items:center;gap:12px;margin:20px 0 22px;padding:14px 16px;border-radius:14px;background:linear-gradient(110deg,rgba(139,123,255,.22),rgba(34,211,238,.1));border:1px solid rgba(139,123,255,.4);font-size:15.5px;color:#f0efff}' +
    '.cg-role strong{color:#fff}.cg-star{flex:none;display:grid;place-items:center;width:34px;height:34px;border-radius:10px;background:linear-gradient(110deg,#8b7bff,#22d3ee);color:#0a0b12;font-weight:800}' +
    '.cg-label{display:flex;align-items:center;gap:10px;margin:0 0 12px;font:700 12px/1 ui-monospace,monospace;letter-spacing:.1em;text-transform:uppercase;color:#b9adff}' +
    '.cg-label:after{content:"";flex:1;height:1px;background:rgba(255,255,255,.08)}.cg-label.team{color:#8f92ad;margin-top:22px}' +
    '.cg-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px}' +
    '.cg-card{display:flex;align-items:center;gap:14px;padding:16px;border-radius:16px;color:#fff !important;text-decoration:none !important;background:linear-gradient(140deg,rgba(139,123,255,.16),#171a2e 70%);border:1px solid rgba(139,123,255,.38);transition:transform .15s,border-color .15s,box-shadow .15s}' +
    '.cg-card:hover,.cg-card:focus-visible{transform:translateY(-2px);border-color:#a89bff;box-shadow:0 12px 30px -12px rgba(139,123,255,.7);outline:none}' +
    '.cg-ic{flex:none;display:grid;place-items:center;width:46px;height:46px;border-radius:13px;background:rgba(139,123,255,.2);font-size:22px}' +
    '.cg-card b{display:block;font-size:16.5px;line-height:1.25;color:#fff}.cg-card small{display:block;margin-top:3px;color:#a9abc6;font-size:13.5px}' +
    '.cg-go{margin-left:auto;color:#a89bff;font-size:20px}' +
    '.cg-here{margin-left:6px;padding:2px 7px;border-radius:6px;background:rgba(34,211,238,.18);color:#7de9ff;font:700 10px/1.4 ui-monospace,monospace;vertical-align:2px}' +
    '.cg-chips{display:flex;flex-wrap:wrap;gap:8px}' +
    '.cg-chip{display:inline-flex;align-items:center;gap:8px;padding:10px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.12);background:#171a2e;color:#d6d8ea !important;text-decoration:none !important;font:600 14px/1 system-ui,sans-serif}' +
    '.cg-chip:hover,.cg-chip:focus-visible{border-color:#22d3ee;color:#fff !important;outline:none}' +
    '.cg-foot{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-top:24px;padding-top:18px;border-top:1px solid rgba(255,255,255,.08)}' +
    '.cg-primary{white-space:nowrap;display:inline-flex;align-items:center;gap:8px;background:linear-gradient(110deg,#8b7bff,#22d3ee);color:#0a0b12 !important;text-decoration:none !important;border:0;border-radius:999px;padding:13px 22px;font:800 15px/1 system-ui,sans-serif;box-shadow:0 10px 26px -10px rgba(139,123,255,.8)}' +
    '.cg-ghost{white-space:nowrap;background:transparent;color:#e8e9f3;border:1px solid rgba(255,255,255,.16);border-radius:999px;padding:12px 18px;font:600 14px/1 system-ui,sans-serif;cursor:pointer}' +
    '.cg-ghost:hover{border-color:#8b7bff}' +
    '.cg-foot .cg-port{margin-left:auto;color:#22d3ee !important;font-weight:600;text-decoration:none;font-size:14px}' +
    '.cg-note{margin:12px 0 0;font-size:12.5px;color:#7f829d}' +
    '@media(max-width:640px){.cg-back{align-items:flex-end;padding:0}.cg-panel{border-radius:22px 22px 0 0;padding:22px 18px 18px;max-height:92vh}.cg-panel h2{font-size:24px}.cg-cards{grid-template-columns:1fr}.cg-card{padding:13px}' +
    '.cg-foot{position:sticky;bottom:-18px;background:#0f1120;margin:18px -18px -18px;padding:14px 18px}.cg-primary{flex:1 1 100%;justify-content:center;padding:15px 22px;font-size:16px}.cg-ghost{flex:1}.cg-foot .cg-port{margin-left:0}}';

  function url(p) { return new URL(p, root).href; }
  function isHere(p) { return here === p || (p === 'index.html' && here === ''); }

  function start() {
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    var pill = document.createElement('button');
    pill.type = 'button'; pill.className = 'cg-pill' + (onMine ? ' cg-mine' : '');
    pill.setAttribute('aria-haspopup', 'dialog');
    pill.innerHTML = onMine ? '★ You\'re on <b>my part</b> · guide' : 'Team project · <b>Open guide</b>';
    document.body.appendChild(pill);

    var back = null;
    function close() { if (back) { back.remove(); back = null; pill.focus(); } }
    function open() {
      if (back) return;
      var mine = STEPS.filter(function (s) { return s.mine; }), team = STEPS.filter(function (s) { return !s.mine; });
      back = document.createElement('div'); back.className = 'cg-back';
      back.innerHTML =
        '<div class="cg-panel" role="dialog" aria-modal="true" aria-labelledby="cg-title">' +
          '<div class="cg-row"><div>' +
            '<p class="cg-kicker">Team project · portfolio guide</p>' +
            '<h2 id="cg-title">Explore the CCS website</h2>' +
            '<p class="cg-intro">Our Community Service Club site: events, volunteering and how to join.</p>' +
          '</div><button type="button" class="cg-x" aria-label="Close">×</button></div>' +
          '<div class="cg-role"><span class="cg-star" aria-hidden="true">★</span><span>' + ROLE + '</span></div>' +
          '<p class="cg-label">My work · click to open</p>' +
          '<div class="cg-cards">' + mine.map(function (s) {
            return '<a class="cg-card" href="' + url(s.path) + '"><span class="cg-ic" aria-hidden="true">' + s.icon + '</span>' +
              '<span><b>' + s.label + (isHere(s.path) ? '<span class="cg-here">YOU ARE HERE</span>' : '') + '</b><small>' + s.hint + '</small></span><span class="cg-go" aria-hidden="true">→</span></a>';
          }).join('') + '</div>' +
          '<p class="cg-label team">Also see · teammates\' pages</p>' +
          '<div class="cg-chips">' + team.map(function (s) {
            return '<a class="cg-chip" href="' + url(s.path) + '"><span aria-hidden="true">' + s.icon + '</span>' + s.label + '</a>';
          }).join('') + '</div>' +
          '<div class="cg-foot">' +
            '<a class="cg-primary" href="' + url(mine[0].path) + '">▶ Start with my work</a>' +
            '<button type="button" class="cg-ghost">Explore on my own</button>' +
            '<a class="cg-port" href="https://hub234jq.github.io/project.html?id=csc">← Portfolio</a>' +
          '</div>' +
          '<p class="cg-note">Reopen this guide any time from the button at the bottom.</p>' +
        '</div>';
      document.body.appendChild(back);
      back.addEventListener('click', function (e) {
        if (e.target === back || e.target.closest('.cg-x,.cg-ghost')) close();
        // "Start" on the page you're already on just closes the guide
        var a = e.target.closest('a.cg-primary,a.cg-card');
        if (a && a.href.split('#')[0] === location.href.split('#')[0]) { e.preventDefault(); close(); }
      });
      back.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') close();
        if (e.key === 'Tab') {
          var f = Array.prototype.slice.call(back.querySelectorAll('button, a')); var i = f.indexOf(document.activeElement);
          e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
        }
      });
      back.querySelector('.cg-primary').focus();
      try { localStorage.setItem(KEY, '1'); } catch (err) { /* private mode */ }
    }
    pill.addEventListener('click', open);
    var seen = false;
    try { seen = !!localStorage.getItem(KEY); } catch (err) { /* ignore */ }
    if (!seen) setTimeout(open, 800);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
