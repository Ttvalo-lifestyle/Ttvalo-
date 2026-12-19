(() => {
  const assets = '';
  const categories = ['All drinks', 'Beer & more', 'Cognac', 'Champagne', 'Specials'];

  const drinks = [
    { name: 'Amstel Lager', group: 'Beer & more', detail: '330 ml · Lager', price: 23, image: 'amstel' },
    { name: 'Carling Black Label', group: 'Beer & more', detail: '330 ml · Beer', price: 22, image: 'black-label' },
    { name: 'Castle Lager', group: 'Beer & more', detail: '330 ml · Lager', price: 24, image: 'castle-lager' },
    { name: 'Castle Lite', group: 'Beer & more', detail: '330 ml · Beer', price: 22.5, image: 'castle-lite' },
    { name: 'Corona Extra', group: 'Beer & more', detail: '355 ml · Lager', price: 25, image: 'corona' },
    { name: 'Heineken', group: 'Beer & more', detail: '330 ml · Lager', price: 25, image: 'heineken' },
    { name: 'Sol', group: 'Beer & more', detail: '330 ml · Lager', price: 25, image: 'sol' },
    { name: 'Stella Artois', group: 'Beer & more', detail: '330 ml · Lager', price: 25, image: 'stella' },
    { name: 'Windhoek Lager', group: 'Beer & more', detail: '330 ml · Lager', price: 23.5, image: 'windhoek' },
    { name: 'Savanna Dry', group: 'Beer & more', detail: '300 ml · Cider', price: 25, image: 'savanna' },
    { name: 'Ice Tropez', group: 'Beer & more', detail: '275 ml · Sparkling wine cocktail', price: 85, image: 'ice-tropez' },
    { name: 'Hennessy VS', group: 'Cognac', detail: 'Cognac', price: 750, image: 'hennessy-vs' },
    { name: 'Hennessy VSOP', group: 'Cognac', detail: 'Cognac', price: 1280, image: 'hennessy-vsop' },
    { name: 'Moët Nectar Impérial', group: 'Champagne', detail: 'Champagne', price: 1290, image: 'moet' },
    { name: 'Veuve Clicquot Brut', group: 'Champagne', detail: 'Champagne', price: 1300, image: 'veuve-brut' },
  ];

  const specials = [
    { ...drinks[11], price: 650 },
    { ...drinks[12], price: 1050 },
    { ...drinks[13], price: 1000 },
    { ...drinks[14], price: 1000 },
    { name: 'Veuve Clicquot Rich', group: 'Champagne', detail: 'Champagne', price: 1150, image: 'veuve-rich' },
    { ...drinks[4], detail: '6 × 355 ml · Lager', price: 140 },
    { ...drinks[5], detail: '6 × 330 ml · Lager', price: 140 },
  ];

  const locationQuery = encodeURIComponent('TTValo Lifestyle, 348 Akanani Street, Lulekani, Phalaborwa, South Africa');
  const maps = `https://www.google.com/maps/dir/?api=1&destination=${locationQuery}`;
  const mapEmbed = `https://maps.google.com/maps?q=${locationQuery}&z=16&output=embed`;
  const price = (v) => `R${v.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+,)/g, ' ')}`;

  const iconPaths = {
    down: 'M12 4v15M6 13l6 6 6-6',
    up: 'M12 20V5m-6 6 6-6 6 6',
    external: 'M6 18 18 6M7 6h11v11',
    pin: 'M19 10c0 5-7 10-7 10s-7-5-7-10a7 7 0 1 1 14 0ZM14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z',
    spark: 'M12 2c0 6-4 10-10 10 6 0 10 4 10 10 0-6 4-10 10-10-6 0-10-4-10-10Z',
    bottle: 'M10 3h4m-3 0v5l-3 4v8a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-8l-3-4V3M8 14h8m-8 4h8',
    zoom: 'M15.5 15.5 21 21M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM7 10h6m-3-3v6',
    close: 'm6 6 12 12M18 6 6 18',
    play: 'm8 5 11 7-11 7z',
    pause: 'M9 5v14m6-14v14',
  };
  const icon = (kind, cls = 'size-5') =>
    `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="${cls}"><path d="${iconPaths[kind]}"/></svg>`;
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  // Static icons, map links, map iframe, hide-on-error images
  document.querySelectorAll('[data-icon]').forEach((el) => {
    el.outerHTML = icon(el.dataset.icon, el.dataset.class || 'size-5');
  });
  document.querySelectorAll('[data-maps]').forEach((a) => { a.href = maps; });
  document.getElementById('map').src = mapEmbed;
  document.querySelectorAll('img[data-hide-on-error]').forEach((img) => {
    const hide = () => { img.hidden = true; };
    img.addEventListener('error', hide);
    if (img.complete && img.naturalWidth === 0) hide();
  });

  // Menu
  let selected = 'All drinks';
  const filters = document.getElementById('filters');
  const grid = document.getElementById('grid');
  const eyebrow = document.getElementById('eyebrow');
  const title = document.getElementById('menu-title');
  const count = document.getElementById('count');
  const note = document.getElementById('special-note');
  let shown = [];

  const imgClasses = (d) =>
    `absolute top-[9%] left-1/2 z-10 h-[81%] max-w-[73%] -translate-x-1/2 object-contain drop-shadow-[0_6px_7px_#0008] transition-transform duration-300 group-hover:-translate-y-1 ${d.image === 'heineken' || d.image === 'hennessy-vs' ? 'rounded-xl' : ''}`;

  function renderFilters() {
    filters.innerHTML = categories.map((c) => {
      const on = c === selected;
      return `<button type="button" data-cat="${esc(c)}" aria-pressed="${on}" class="inline-flex min-h-11 cursor-pointer items-center gap-2 border px-3 text-sm font-semibold transition-colors sm:px-4 ${on ? 'border-gold bg-gold text-ink' : 'border-line bg-transparent text-[#d0c6ba] hover:border-gold hover:text-gold'}">${c === 'Specials' ? icon('spark', 'size-3.5') : ''}${esc(c)}</button>`;
    }).join('');
  }

  function card(d, i, special) {
    const media = d.image
      ? `<img src="${assets}${d.image}.webp" alt="" loading="lazy" data-fallback class="${imgClasses(d)}" />`
      : icon('bottle', 'relative size-15 text-[#bd9569]');
    return `<article class="group relative flex min-w-0 flex-col border border-line bg-[#11100e] transition-colors hover:border-[#8a6a43]">
      <div class="relative grid h-39 place-items-center overflow-hidden border-b border-line bg-[radial-gradient(ellipse_at_50%_88%,#30241a_0%,#191510_44%,#141210_73%)] sm:h-44">
        <div aria-hidden="true" class="absolute bottom-[11%] h-2 w-21 rounded-[50%] bg-black/80 blur-[3px]"></div>
        ${media}
        ${special ? '<span class="absolute top-2 left-2 border border-gold/40 bg-ink px-2 py-1 text-xs font-semibold uppercase tracking-wider text-gold">Special</span>' : ''}
        <span aria-hidden="true" class="absolute right-2.5 bottom-2.5 z-10 grid size-8 place-items-center rounded-full border border-gold/40 bg-ink text-gold group-hover:border-gold">${icon('zoom', 'size-4')}</span>
      </div>
      <div class="flex flex-1 flex-col justify-between gap-3 px-3.5 py-3.5 sm:px-4.5">
        <div>
          <h3 class="text-[15px] leading-snug font-semibold sm:text-[17px]"><button type="button" data-index="${i}" aria-haspopup="dialog" aria-label="View ${esc(d.name)}, ${price(d.price)}" class="cursor-pointer text-left after:absolute after:inset-0 after:z-20 focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-gold">${esc(d.name)}</button></h3>
          <p class="mt-1 text-sm leading-snug text-muted">${esc(d.detail)}</p>
        </div>
        <p class="text-base font-semibold tracking-wide text-gold tabular-nums">${price(d.price)}</p>
      </div>
    </article>`;
  }

  function render() {
    const isSpecial = selected === 'Specials';
    shown = isSpecial ? specials : selected === 'All drinks' ? drinks : drinks.filter((d) => d.group === selected);
    renderFilters();
    eyebrow.textContent = isSpecial ? '7–9 pm only' : 'From the bar';
    title.textContent = isSpecial ? 'Bar specials' : selected === 'All drinks' ? 'The drinks list' : selected;
    count.innerHTML = `${shown.length} ${shown.length === 1 ? 'drink' : 'drinks'} <span class="px-1.5 text-gold">·</span> ZAR`;
    note.hidden = !isSpecial;
    grid.innerHTML = shown.map((d, i) => card(d, i, isSpecial)).join('');
    // Fallback bottle icon when a product photo is missing
    grid.querySelectorAll('img[data-fallback]').forEach((img) => {
      const fail = () => img.replaceWith(Object.assign(document.createElement('span'), { innerHTML: icon('bottle', 'relative size-15 text-[#bd9569]') }).firstChild);
      img.addEventListener('error', fail, { once: true });
      if (img.complete && img.naturalWidth === 0) fail();
    });
  }

  function select(cat) { selected = cat; render(); }

  filters.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-cat]');
    if (b) select(b.dataset.cat);
  });
  document.querySelectorAll('[data-select]').forEach((a) => a.addEventListener('click', () => select(a.dataset.select)));
  grid.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-index]');
    if (b) openDialog(shown[Number(b.dataset.index)], selected === 'Specials', b);
  });

  // Product dialog
  function openDialog(drink, special, trigger) {
    const dlg = document.createElement('dialog');
    dlg.setAttribute('aria-labelledby', 'product-title');
    dlg.className = 'fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto border border-[#725737] bg-ink p-0 text-ivory shadow-2xl backdrop:bg-black/80';
    let zoomed = false;
    const photo = () => `<button type="button" data-zoom aria-label="Zoom in on product photo" aria-pressed="false" class="relative grid h-[min(53dvh,27rem)] min-h-36 w-full place-items-center overflow-hidden bg-[radial-gradient(ellipse_at_center,#2e2217,#13100e_72%)] p-4 focus-visible:outline-offset-[-4px] cursor-zoom-in">
        <img src="${assets}${drink.image}.webp" alt="${esc(drink.name)}" class="size-full min-h-0 origin-[50%_69%] object-contain transition-transform duration-300" />
        <span aria-hidden="true" data-zoom-label class="absolute right-3 bottom-3 flex items-center gap-2 border border-gold/45 bg-ink px-3 py-2 text-sm font-semibold text-gold">${icon('zoom', 'size-4')} <span>Zoom in</span></span>
      </button>`;
    const none = `<div class="grid min-h-48 content-center justify-items-center gap-2 bg-[#1b1510] p-4 text-muted">${icon('bottle', 'size-12 text-gold')}<p class="text-sm">Product photo unavailable</p></div>`;
    dlg.innerHTML = `<div>
      <div class="flex items-center justify-between gap-3 border-b border-line px-4 py-2 sm:px-5">
        <p class="text-sm font-semibold tracking-wider text-gold uppercase">${special ? 'Bar special · 7–9 pm' : 'From the bar'}</p>
        <button type="button" data-close autofocus aria-label="Close product preview" class="grid size-11 shrink-0 cursor-pointer place-items-center border border-line text-gold hover:border-gold">${icon('close')}</button>
      </div>
      <div data-photo>${drink.image ? photo() : none}</div>
      <div class="flex flex-wrap items-end justify-between gap-x-4 gap-y-2 border-t border-line px-4 py-4 sm:px-5">
        <div><h2 id="product-title" class="font-display text-3xl font-semibold">${esc(drink.name)}</h2><p class="mt-1 text-sm text-muted">${esc(drink.detail)}</p></div>
        <p class="text-lg font-bold text-gold">${price(drink.price)}</p>
      </div>
    </div>`;
    document.body.appendChild(dlg);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const img = dlg.querySelector('[data-photo] img');
    if (img) img.addEventListener('error', () => { dlg.querySelector('[data-photo]').innerHTML = none; });

    dlg.addEventListener('click', (e) => {
      if (e.target === dlg || e.target.closest('[data-close]')) return dlg.close();
      const z = e.target.closest('[data-zoom]');
      if (z) {
        zoomed = !zoomed;
        z.setAttribute('aria-pressed', zoomed);
        z.setAttribute('aria-label', zoomed ? 'Zoom out of product photo' : 'Zoom in on product photo');
        z.classList.toggle('cursor-zoom-out', zoomed);
        z.classList.toggle('cursor-zoom-in', !zoomed);
        z.querySelector('img').classList.toggle('scale-[2.15]', zoomed);
        z.querySelector('[data-zoom-label] span').textContent = zoomed ? 'Zoom out' : 'Zoom in';
      }
    });
    dlg.addEventListener('close', () => {
      document.body.style.overflow = prevOverflow;
      dlg.remove();
      if (trigger) trigger.focus({ preventScroll: true });
    });
    dlg.showModal();
  }

  // Hero video
  const video = document.getElementById('hero-video');
  const toggle = document.getElementById('video-toggle');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let failed = false;
  const setToggle = (playing) => {
    toggle.innerHTML = `${icon(playing ? 'pause' : 'play', 'size-4')} ${playing ? 'Pause video' : 'Play video'}`;
  };
  setToggle(false);
  toggle.hidden = false;
  video.addEventListener('playing', () => { if (!failed) video.classList.replace('opacity-0', 'opacity-100'); setToggle(true); });
  video.addEventListener('pause', () => setToggle(false));
  video.addEventListener('error', () => { failed = true; video.classList.replace('opacity-100', 'opacity-0'); toggle.hidden = true; });
  const sync = () => {
    if (reduced.matches) video.pause();
    else { video.muted = true; video.play().catch(() => setToggle(false)); }
  };
  sync();
  reduced.addEventListener('change', sync);
  toggle.addEventListener('click', () => {
    if (video.paused) video.play().catch(() => setToggle(false));
    else video.pause();
  });

  render();
})();
