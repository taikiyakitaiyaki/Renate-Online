'use strict';

(() => {
  const page = document.querySelector('.search-page');
  const form = page?.querySelector('.hero-search');
  const input = form?.querySelector('.hero-search-input');
  if (!(page instanceof HTMLElement) || !(form instanceof HTMLFormElement) || !(input instanceof HTMLInputElement)) return;

  const root = new URL('../', location.href);
  const query = (new URLSearchParams(location.search).get('q') || '').trim().slice(0, 120);
  input.value = query;
  form.action = new URL('sok/', root).href;
  if (!query) return;

  const normalize = (value) => value
    .toLocaleLowerCase('nb-NO')
    .replace(/æ/g, 'ae').replace(/ø/g, 'o').replace(/å/g, 'a')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim();
  const ignored = new Set(['hva', 'hvordan', 'hvorfor', 'hvor', 'hvilken', 'kan', 'jeg', 'det', 'den', 'ikke', 'er', 'pa', 'i', 'og', 'til', 'for', 'med', 'av', 'en', 'et', 'nar']);
  const terms = normalize(query).split(' ').filter((term) => term.length >= 2 && !ignored.has(term));
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const localUrl = (value) => {
    const match = String(value || '').match(/^([^?#]*)(\?[^#]*)?(#.*)?$/);
    let path = (match?.[1] || '').replace(/^\/+/, '');
    if (/^(kategori|artikkel)\/[^/]+$/.test(path)) path += '/';
    return new URL(`${path}${match?.[2] || ''}${match?.[3] || ''}`, root).href;
  };
  const candidates = [];
  for (const item of window.LENA_SEARCH || []) {
    candidates.push({ title: item.title || item.page, category: item.page, summary: item.text, url: item.url, searchable: `${item.page} ${item.title} ${item.text}` });
  }

  const catalogUrl = new URL('assets/search-catalog.json', root);
  fetch(catalogUrl).then((response) => response.ok ? response.json() : []).catch(() => []).then((catalog) => {
    for (const item of catalog) {
      candidates.push({ title: item.title, category: item.badge, summary: item.desc, url: item.url, searchable: `${item.title} ${item.desc} ${item.keywords}` });
    }

    const q = normalize(query);
    const scored = candidates.map((item) => {
      const title = normalize(item.title || '');
      const body = normalize(item.searchable || '');
      let score = title.includes(q) ? 12 : 0;
      if (body.includes(q)) score += 8;
      for (const term of terms) {
        if (title.includes(term)) score += 6;
        else if (body.includes(term)) score += 3;
        else if (term.length >= 3 && body.split(' ').some((word) => word.startsWith(term) || term.startsWith(word))) score += 1;
      }
      return { ...item, score, href: localUrl(item.url) };
    }).filter((item) => item.score > 0);

    const unique = new Map();
    for (const item of scored.sort((a, b) => b.score - a.score)) {
      if (!unique.has(item.href)) unique.set(item.href, item);
    }
    const results = [...unique.values()].slice(0, 10);
    page.querySelectorAll('.search-no-results, .search-no-results-card, .search-result-count, .search-results, .search-support-card').forEach((element) => element.remove());

    const output = document.createElement('div');
    output.id = 'static-search-results';
    form.insertAdjacentElement('afterend', output);
    if (results.length === 0) {
      output.innerHTML = `<p class="search-no-results" role="status">Ingen treff for «${escapeHtml(query)}». Prøv et annet søkeord.</p>`;
      return;
    }

    const list = results.map((item) => `
      <li><a class="chapter search-result" href="${escapeHtml(item.href)}">
        <span class="search-result-category">${escapeHtml(item.category || 'Hjelpesenter')}</span>
        <span class="chapter-title">${escapeHtml(item.title || '')}</span>
        <span class="chapter-summary">${escapeHtml((item.summary || '').slice(0, 240))}</span>
      </a></li>`).join('');
    output.innerHTML = `<p class="search-result-count">Fant ${results.length} ${results.length === 1 ? 'treff' : 'treff'} for «${escapeHtml(query)}».</p><ol class="chapters search-results" aria-label="Søkeresultater">${list}</ol>`;
  });
})();
