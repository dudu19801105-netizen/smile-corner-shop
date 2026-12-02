document.addEventListener('DOMContentLoaded', () => {
  const input = document.querySelector('#bookSearch');
  const buttons = [...document.querySelectorAll('[data-filter]')];
  const cards = [...document.querySelectorAll('[data-book]')];
  const sections = [...document.querySelectorAll('section[data-book-section]')];
  const statusButtons = [...document.querySelectorAll('[data-status-filter]')];
  let statusActive = 'all';
  let page = 1;
  const pageSize = 20;
  const countAnchor = document.querySelector('#resultCount');
  const pagingEnabled = Boolean(countAnchor && cards.length && sections.length);
  const pager = document.createElement('nav');
  pager.id = 'sc-catalog-pagination';
  pager.setAttribute('aria-label', '書庫分頁 / Catalog pagination');
  pager.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;margin:24px 0';
  if (pagingEnabled) sections[sections.length - 1].after(pager);
  function renderPager(total) {
    pager.replaceChildren();
    pager.hidden = !pagingEnabled || total <= 1;
    if (pager.hidden) return;
    function add(label, target, disabled, current) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'btn secondary';
      button.textContent = label;
      button.disabled = disabled;
      if (current) button.setAttribute('aria-current', 'page');
      button.addEventListener('click', () => {
        page = target;
        apply();
        countAnchor.scrollIntoView({block:'start'});
        countAnchor.setAttribute('tabindex','-1');
        countAnchor.focus({preventScroll:true});
      });
      pager.append(button);
    }
    add('上一頁 / Previous', page - 1, page === 1, false);
    const shown = [...new Set([1, page-2, page-1, page, page+1, page+2, total])].filter(n=>n>=1&&n<=total).sort((a,b)=>a-b);
    shown.forEach((n,i)=>{
      if(i && n-shown[i-1]>1){const span=document.createElement('span');span.textContent='…';pager.append(span);}
      add(String(n),n,n===page,n===page);
    });
    add('下一頁 / Next', page + 1, page === total, false);
  }
  const sort = document.querySelector('#bookSort');
  const clear = document.querySelector('#clearBookFilters');
  const originalPositions = new Map(cards.map((card, index) => [card, index]));
  const count = document.querySelector('#resultCount');
  const empty = document.querySelector('#emptyResults');
  const allowed = new Set(['all', ...buttons.map(button => button.dataset.filter)]);
  let active = allowed.has(decodeURIComponent(location.hash.slice(1))) ? decodeURIComponent(location.hash.slice(1)) : 'all';

  function apply() {
    const ordering = sort?.value || 'default';
    const ordered = [...cards].sort((a, b) => {
      if (ordering === 'default') return originalPositions.get(a) - originalPositions.get(b);
      const first = a.querySelector('h3')?.textContent.trim() || '';
      const second = b.querySelector('h3')?.textContent.trim() || '';
      const difference = first.localeCompare(second, 'en', { sensitivity: 'base' });
      return ordering === 'za' ? -difference : difference;
    });
    for (const card of ordered) card.parentElement.appendChild(card);
    const query = (input?.value || '').trim().toLocaleLowerCase();
    // Sections retain their category grouping; paginate in actual visual order.
    const visualOrder = sections.length ? sections.flatMap(section => [...section.querySelectorAll('[data-book]')]) : ordered;
    const matched = visualOrder.filter(card => {
      const category = card.dataset.category || '';
      return (active === 'all' || category === active) &&
        (statusActive === 'all' || card.dataset.status === statusActive) &&
        (!query || card.textContent.toLocaleLowerCase().includes(query));
    });
    const matches = matched.length;
    const totalPages = Math.max(1, Math.ceil(matches / pageSize));
    page = Math.max(1, Math.min(page, totalPages));
    const visibleCards = new Set(pagingEnabled ? matched.slice((page-1)*pageSize,page*pageSize) : matched);
    for (const card of cards) card.classList.toggle('hidden', !visibleCards.has(card));
    renderPager(totalPages);
    for (const section of sections) {
      section.classList.toggle('hidden', !section.querySelector('[data-book]:not(.hidden)'));
    }
    buttons.forEach(button => {
      const selected = button.dataset.filter === active;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    statusButtons.forEach(button => {
      const selected = button.dataset.statusFilter === statusActive;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    if (count) count.textContent = `找到 ${matches} 本書（書庫共 ${cards.length} 本）` + (pagingEnabled && matches ? `｜第 ${page} / ${totalPages} 頁｜顯示 ${(page-1)*pageSize+1}–${Math.min(page*pageSize,matches)} 本` : '');
    if (empty) empty.classList.toggle('hidden', matches > 0);
  }

  input?.addEventListener('input', () => { page = 1; apply(); });
  sort?.addEventListener('change', () => { page = 1; apply(); });
  clear?.addEventListener('click', () => {
    if (input) input.value = '';
    if (sort) sort.value = 'default';
    active = 'all';
    statusActive = 'all';
    page = 1;
    history.replaceState(null, '', location.pathname + location.search);
    apply();
    input?.focus();
  });
  buttons.forEach(button => button.addEventListener('click', () => {
    active = button.dataset.filter || 'all';
    page = 1;
    if (active === 'all') history.replaceState(null, '', location.pathname + location.search);
    else history.replaceState(null, '', '#' + active);
    apply();
  }));
  statusButtons.forEach(button => button.addEventListener('click', () => {
    statusActive = button.dataset.statusFilter || 'all';
    page = 1;
    apply();
  }));
  window.addEventListener('hashchange', () => {
    const selected = decodeURIComponent(location.hash.slice(1));
    if (allowed.has(selected)) { active = selected; page = 1; apply(); }
  });
  apply();
});