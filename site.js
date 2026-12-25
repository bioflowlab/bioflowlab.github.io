const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
{
const $ = i => document.getElementById(i), esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const LIVE = location.hostname.endsWith('github.io');

/* content */
const link = p => p.doi ? 'https://doi.org/' + p.doi : 'https://scholar.google.com/scholar?q=' + encodeURIComponent(p.ti);
const pic = t => `<div class="pic"><picture><source media="(prefers-reduced-motion: reduce)" srcset="img/${t.img}.jpg"><img src="img/${t.img}.webp" alt="${esc(t.alt)}" width="640" height="360" loading="lazy"></picture></div>`;
$('nJ').textContent = PUBS.filter(p => p.t === 'J').length; $('nC').textContent = PUBS.filter(p => p.t === 'C').length; $('yr').textContent = new Date().getFullYear();
$('cards').innerHTML = THEMES.map(t => `<a href="#theme-${t.id}">${pic(t)}<h3>${t.t}</h3><p>${t.s}</p></a>`).join('');
$('jump').innerHTML = THEMES.map(t => `<a href="#theme-${t.id}">${t.t}</a>`).join('');
const ref = p => `<li><a href="${link(p)}">${esc(p.ti)}</a><br><span>${esc(p.ve)}, ${p.y}</span></li>`;
$('themes').innerHTML = THEMES.map(t => { const L = PUBS.filter(p => p.tg === t.id && (p.t === 'J' || t.id === 'bio')), a = L.slice(0, 3), b = L.slice(3);
  return `<section class="theme" id="theme-${t.id}">${pic(t)}<div><h2>${t.t}</h2><p class="say">${t.s}</p><p>${t.p}</p><h3>Related papers</h3><ul class="refs" style="margin-top:8px">${a.map(ref).join('')}</ul>${b.length ? `<details><summary>${b.length} more</summary><ul class="refs">${b.map(ref).join('')}</ul></details>` : ''}</div></section>`; }).join('');
$('news').innerHTML = NEWS.map(n => `<li><b>${n[0]}</b><span>${esc(n[1])}${n[2] ? ` <a href="${n[2]}">${n[3]}</a>` : ''}</span></li>`).join('');
$('subj').innerHTML = SUBJ.map(s => `<a href="https://krsourav678.github.io/virtual-labs-me/${s[1]}/">${esc(s[0])}</a>`).join('');
$('ppl').innerHTML = PPL.map(p => `<li><b>${esc(p[0])}</b><span style="color:#b9cadb">${esc(p[1])}</span></li>`).join('');
$('vids').innerHTML = VIDS.map((v, i) => `<a href="https://drive.google.com/file/d/${v[1]}/view" data-id="${v[1]}" class="${i ? '' : 'lead'}"><div class="pic${v[2].startsWith('recon') ? ' fit' : ''}"><img src="img/${v[2]}.jpg" alt="" loading="lazy"></div><h3>${esc(v[0])}</h3><span>${v[3]}</span></a>`).join('');
if (LIVE) $('vids').querySelectorAll('a').forEach(a => a.addEventListener('click', e => { // play in place
  if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault();
  const d = document.createElement('div'); d.className = a.className; d.innerHTML = `<div class="pic"><iframe src="https://drive.google.com/file/d/${a.dataset.id}/preview" title="Video" allow="autoplay" allowfullscreen></iframe></div>` + a.innerHTML.slice(a.innerHTML.indexOf('<h3'));
  a.replaceWith(d);
}));

/* citations */
$('nums').innerHTML = ['Citations', 'h-index', 'i10-index'].map((n, i) => `<div><b>${SCHOLAR.all[i]}</b><span>${n}</span></div>`).join('');
$('snapd').innerHTML = `${SCHOLAR.since[0]} citations since 2021. From <a href="https://scholar.google.com/citations?user=wocdHicAAAAJ&hl=en">Google Scholar</a>, ${SCHOLAR.date}.`;
const top = Math.max(...SCHOLAR.years.map(y => y[1]));
$('years').innerHTML = SCHOLAR.years.map(y => `<div>${y[1]}<i style="height:${y[1] / top * 72}%"></i>’${String(y[0]).slice(2)}</div>`).join('');

/* publication list */
let topic = 'all', type = 'all';
const chip = (k, n, on) => `<button data-k="${k}" aria-pressed="${on}">${n}</button>`;
function pubs() {
  const q = $('q').value.trim().toLowerCase(), hit = p => !q || (p.ti + p.au + p.ve).toLowerCase().includes(q);
  $('topics').innerHTML = chip('all', 'All topics ' + PUBS.length, topic === 'all') + Object.entries(TOPICS).map(([k, n]) => chip(k, n + ' ' + PUBS.filter(p => p.tg === k).length, topic === k)).join('');
  $('types').innerHTML = [['all', 'Journals and conferences'], ['J', 'Journals'], ['C', 'Conferences']].map(([k, n]) => chip(k, n, type === k)).join('');
  const L = PUBS.filter(p => (topic === 'all' || p.tg === topic) && (type === 'all' || p.t === type) && hit(p)).sort((a, b) => b.y - a.y || (a.t < b.t) - (a.t > b.t));
  $('count').textContent = L.length ? `${L.length} shown` : 'No papers match. Try another topic or a shorter search.';
  let y = 0;
  $('plist').innerHTML = L.map(p => (p.y !== y ? `<h2 class="yr">${y = p.y}</h2>` : '') + `<article class="pub"><b class="t">${esc(p.ti)}</b><div>${esc(p.au).replace(/Sourav, K\./g, '<strong>$&</strong>')}</div><div><i>${esc(p.ve)}</i> · ${p.t === 'J' ? 'Journal' : 'Conference'} · <a href="${link(p)}">${p.doi ? 'doi.org/' + p.doi : 'Find on Scholar'}</a></div></article>`).join('');
}
const pick = (id, set) => $(id).addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; set(b.dataset.k); pubs(); $(id).querySelector(`[data-k="${b.dataset.k}"]`).focus(); });
pick('topics', k => { topic = k; }); pick('types', k => { type = k; }); $('q').addEventListener('input', pubs); pubs();

/* pages: #research, #publications … (older section links still work) */
const OLD = { top: 'home', about: 'people', videos: 'gallery', lab: 'people' }, base = document.title;
function route(first) {
  let h = location.hash.slice(1); h = OLD[h] || h;
  if (h === 'contact') { $('foot').scrollIntoView(); return; }
  const th = h.startsWith('theme-') && $(h), v = th ? 'research' : document.querySelector(`[data-view="${CSS.escape(h)}"]`) ? h : 'home';
  document.querySelectorAll('[data-view]').forEach(e => e.classList.toggle('on', e.dataset.view === v));
  $('nav').querySelectorAll('a').forEach(a => { const on = a.hash === '#' + v; on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); if (on) document.title = v === 'home' ? base : a.textContent + ' | BioFlow Dynamics Laboratory'; });
  $('nav').classList.remove('open'); $('menu').setAttribute('aria-expanded', false);
  if (th) th.scrollIntoView(); else if (!first || h) scrollTo(0, 0);
  if (v !== 'home') finish();
}
$('menu').onclick = () => $('menu').setAttribute('aria-expanded', $('nav').classList.toggle('open'));

/* welcome: once per visit, skippable, never with reduced motion */
const wel = $('welcome'); let stop = null;
function finish() { if (stop) stop(); stop = null; wel.hidden = true; }
function welcome() {
  finish(); wel.hidden = false; wel.style.background = ''; scrollTo(0, 0);
  stop = startWelcome(k => { wel.style.background = `rgba(10,26,44,${Math.max(0, 1 - k * 1.5)})`; }, finish);
}
$('skip').onclick = finish; $('again').onclick = welcome;
addEventListener('keydown', e => { if (e.key === 'Escape') finish(); });
addEventListener('scroll', () => { if (stop && scrollY > 120) finish(); }, { passive: true });
addEventListener('hashchange', () => route());
route(true); startFlow();
let seen = false; try { seen = sessionStorage.getItem('welcomed'); sessionStorage.setItem('welcomed', 1); } catch (e) {}
if (REDUCED) $('again').hidden = true; else if (!seen && !location.hash.replace('#home', '')) welcome();

/* visitor counter runs only on the public site */
if (LIVE) { const s = document.createElement('script'); s.async = true; s.dataset.goatcounter = 'https://krsourav678.goatcounter.com/count'; s.src = 'https://gc.zgo.at/count.js'; document.body.append(s); }
}
