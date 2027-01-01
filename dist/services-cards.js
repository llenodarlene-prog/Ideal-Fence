(() => {
  const main = document.querySelector('#main');
  const path = location.pathname.replace(/\/$/, '');
  const fenceHub = path === '/fences';
  const comparePage = path === '/compare-fences';
  const workPage = path === '/resources/photo-gallery';
  const areaPage = path === '/indiana-fence-company';
  const kokomoPage = path === '/indiana-fence-company/kokomo-indiana-fence-company';
  const tiptonPage = path === '/indiana-fence-company/tipton-indiana-fence-company';
  const marionPage = path === '/indiana-fence-company/marion-indiana-fence-company';
  const citySlug = path.match(/^\/indiana-fence-company\/([a-z-]+)-indiana-fence-company$/)?.[1];
  const cityDetails = window.locationPages?.[citySlug];
  const cityName = cityDetails?.name;
  const frankfortPage = citySlug === 'frankfort';
  const cityPage = Boolean(cityName);
  const aboutPage = path === '/company/about-us';
  const editorialPage = comparePage || workPage || areaPage || cityPage || aboutPage;
  const expandableCatalogs = cityPage || aboutPage;
  const privacy = path === '/fences/privacy-fence';
  const vinyl = path === '/fences/vinyl-fence';
  const wood = path === '/fences/wood-fence';
  const aluminum = path === '/fences/aluminum-fence';
  const chainLink = path === '/fences/chain-link-fence';
  const materialPage = privacy || vinyl || wood || aluminum || chainLink;
  const material = materialPage ? path.split('/').at(-1).replace(/-fence$/, '') : '';
  const fencePage = fenceHub || materialPage;
  const hero = main.querySelector(fencePage ? '.rich-hero' : editorialPage ? '.page-hero' : '.p1-hero');
  const problem = main.querySelector('.p1-problem');
  const detail = {
    '/services/fence-installation': {
      heroAccent: 'right yard problem.',
      photo: '/assets/wood.jpg',
      alt: 'Cedar privacy fence along a residential yard',
      scopeId: 'installation-scope',
      decisionId: 'choosing-materials',
      decisionLabel: 'Choosing materials',
      decisionAccent: 'on the job.',
      decisionLinks: ['/fences/privacy-fence/', '/compare-fences/', '/fences/aluminum-fence/', '/services/gate-installation-replacement/'],
      quoteAccent: 'fence installation?',
    },
    '/services/fence-replacement-removal': {
      heroAccent: 'repeating its problems.',
      photo: '/assets/replacement-new.jpg',
      alt: 'Wood privacy fence around a residential yard at dusk',
      yardUsesHeroPhoto: true,
      scopeId: 'replacement-scope',
      decisionId: 'plan-the-replacement',
      decisionLabel: 'Plan the replacement',
      decisionAccent: 'change the plan?',
      decisionPhoto: '/assets/wood.jpg',
      decisionLinks: ['/compare-fences/', '/fences/', '/services/fence-repair/', '#replacement-scope'],
      quoteAccent: 'fence replacement and removal?',
    },
    '/services/gate-installation-replacement': {
      heroAccent: 'work every day.',
      photo: '/assets/gate-new.jpg',
      alt: 'Black metal gate and fence beside a tree-lined yard',
      yardUsesHeroPhoto: true,
      scopeId: 'gate-scope',
      decisionId: 'plan-the-gate',
      decisionLabel: 'Plan the gate',
      decisionAccent: 'just the opening.',
      decisionLinks: ['#gate-scope', '#how-it-works', '/services/fence-repair/', '#gate-scope'],
      quoteAccent: 'gate installation and replacement?',
    },
    '/services/fence-repair': {
      heroAccent: 'choosing the fence fix.',
      photo: '/assets/black-chain-link-fence-autumn-yard.jpg',
      alt: 'Black chain-link fence along a yard with autumn trees',
      yardUsesHeroPhoto: true,
      scopeId: 'repair-scope',
      decisionId: 'repair-or-replace',
      decisionLabel: 'Repair or replace',
      decisionAccent: 'right next step?',
      decisionLinks: ['#repair-scope', '#how-it-works', '/services/fence-replacement-removal/', '/compare-fences/'],
      quoteAccent: 'fence repair?',
    },
    '/services/fence-cleaning-staining-maintenance': {
      heroAccent: 'you already have.',
      photo: '/assets/maintenance-new.jpg',
      alt: 'Wood privacy fence around a patio with potted flowers',
      scopeId: 'maintenance-scope',
      decisionId: 'plan-the-care',
      decisionLabel: 'Plan the care',
      decisionAccent: 'before the surface.',
      decisionLinks: ['#maintenance-scope', '/fences/wood-fence/', '/services/gate-installation-replacement/', '/compare-fences/'],
      quoteAccent: 'fence cleaning, staining and maintenance?',
    },
  }[path];
  const [areaServices, areaOptions] = areaPage ? main.querySelectorAll('.area-catalog-grid') : [];
  const serviceGrid = areaServices ?? main.querySelector(materialPage ? '.story-arc' : detail ? '.p1-problem + section .p1-grid' : '.p1-services-grid');
  const fenceGrid = areaOptions ?? main.querySelector(materialPage ? '.fence-style-grid' : fenceHub ? '.hub-flip-grid' : '.p1-options-grid');
  if (!hero || !serviceGrid || !fenceGrid) return;
  const cityHero = cityPage ? hero.querySelector(':scope > img') : null;

  document.body.classList.add('services-card-theme');
  if (comparePage || areaPage || cityPage || aboutPage) {
    document.addEventListener('DOMContentLoaded', () => {
      const section = main.querySelector(':scope > .services-hero-divider');
      if (section) insertPicketDivider(section);
    }, { once: true });
  }

  function insertPicketDivider(section) {
    const divider = document.createElement('div');
    divider.className = 'if-fd';
    divider.setAttribute('aria-hidden', 'true');
    divider.innerHTML = `
      <span class="fd-row"></span><span class="fd-shine"></span>
      <span class="fd-gate"><svg width="70" height="36" viewBox="0 0 58 30">
        <rect x="2" y="12" width="54" height="2.6" rx="1.3" fill="#EAB308"/>
        <rect x="2" y="22" width="54" height="2.6" rx="1.3" fill="#EAB308"/>
        <path d="M10 30V9l5-6 5 6v21z" fill="#EAB308"/>
        <path d="M24 30V7l5-6 5 6v23z" fill="#1D4ED8"/>
        <path d="M38 30V9l5-6 5 6v21z" fill="#EAB308"/>
      </svg></span>`;
    section.before(divider);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) divider.classList.add('is-in');
        divider.classList.toggle('is-vis', entry.isIntersecting);
      }, { threshold: .5 }).observe(divider);
    } else {
      divider.classList.add('is-in', 'is-vis');
    }
  }
  if (detail || fencePage || editorialPage) document.body.classList.add('service-detail-card-theme');
  if (editorialPage) {
    document.body.classList.add(aboutPage ? 'why-card-theme' : cityPage ? 'city-card-theme' : areaPage ? 'area-card-theme' : workPage ? 'work-card-theme' : 'compare-card-theme');
    if (cityPage) {
      const citySlug = cityName.toLowerCase();
      document.body.dataset.cardCity = cityName;
      document.body.classList.add(citySlug+'-card-theme');
      document.body.classList.add('planning-city-card-theme');
    }
    hero.className = 'p1-hero';
    hero.querySelector(':scope > img').remove();
    const wrap = hero.querySelector('.wrap');
    const breadcrumb = wrap.querySelector('.breadcrumbs');
    breadcrumb.classList.add('p1-crumb');
    wrap.prepend(breadcrumb, wrap.querySelector('h1'));
    wrap.querySelector(':scope > div')?.remove();
    wrap.insertAdjacentHTML('beforeend', '<a class="button button-blue" href="/contact/">Request a Free Fence Quote</a>');
    const quote = main.querySelector('.quote-banner, .quote-closer');
    quote.closest('section').className = 'p1-cta';
    quote.classList.add('wrap');
    if (!expandableCatalogs) serviceGrid.classList.add('installation-scope-grid');
    if (areaPage) {
      serviceGrid.classList.replace('area-catalog-grid', 'p1-services-grid');
      fenceGrid.classList.replace('area-catalog-grid', 'p1-options-grid');
    }
  }
  if (fencePage) {
    document.body.classList.add('fence-hub-card-theme');
    hero.className = 'p1-hero';
    hero.querySelector(':scope > img')?.remove();
    hero.querySelector('.breadcrumbs').classList.add('p1-crumb');
    const heroQuote = document.createElement('a');
    heroQuote.className = 'button button-blue';
    heroQuote.href = '/contact/';
    heroQuote.textContent = 'Request a Free Fence Quote';
    hero.querySelector('.wrap').append(heroQuote);
    main.querySelector('.service-cta').classList.add('p1-cta');
    if (fenceHub) {
      fenceGrid.classList.add('p1-options-grid');
      fenceGrid.closest('section').querySelector('.hub-section-heading').classList.add('p1-heading');
    } else {
      document.body.classList.add('material-card-theme', `${material}-card-theme`);
      const storyHeading = serviceGrid.closest('section').querySelector('.story-heading');
      storyHeading.classList.add('p1-heading');
      fenceGrid.closest('section').querySelector('.fence-style-heading').classList.add('p1-heading');
      fenceGrid.classList.add('installation-scope-grid');
    }
  }
  if (detail?.scopeId === 'replacement-scope') document.body.classList.add('replacement-card-theme');
  if (detail?.scopeId === 'gate-scope') document.body.classList.add('gate-card-theme');
  if (detail?.scopeId === 'repair-scope') document.body.classList.add('repair-card-theme');
  if (detail?.scopeId === 'maintenance-scope') document.body.classList.add('maintenance-card-theme');
  const header = document.querySelector('#site-header');
  const brand = header.querySelector('.brand');
  const footer = document.querySelector('.footer');
  const phone = footer.querySelector('a[href^="tel:"]');
  const phoneIcon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>';
  const wordmark = document.createElement('span');
  wordmark.className = 'cards-brand-wordmark';
  wordmark.append('Ideal Fence', Object.assign(document.createElement('span'), { textContent: '.' }));
  brand.append(wordmark);
  header.querySelector('.nav-cta').classList.add('cards-arrow');
  new IntersectionObserver(([entry]) => {
    header.classList.toggle('cards-header-past-hero', !entry.isIntersecting && entry.boundingClientRect.top < 0);
  }, { rootMargin: '-76px 0px 0px' }).observe(hero);

  function sectionLabel(container, text) {
    const label = document.createElement('span');
    label.className = 'cards-section-label';
    label.textContent = text;
    container.prepend(label);
  }

  function accentEnding(heading, ending, className = 'services-gold') {
    const text = heading.textContent;
    if (!text.toLowerCase().endsWith(ending)) return;
    const accent = document.createElement('span');
    accent.className = className;
    accent.textContent = text.slice(-ending.length);
    heading.replaceChildren(text.slice(0, -ending.length), accent);
  }

  function callLink(contactCard = false) {
    const link = phone.cloneNode(false);
    link.className = contactCard ? 'cards-faq-contact' : 'text-link cards-call-button';
    const icon = document.createElement('span');
    icon.className = 'cards-call-icon';
    icon.innerHTML = phoneIcon;
    const label = document.createElement('span');
    if (contactCard) {
      const caption = document.createElement('small');
      caption.textContent = 'Visit or contact';
      const number = document.createElement('strong');
      number.textContent = phone.textContent.trim();
      label.append(caption, number);
    } else label.textContent = phone.textContent.trim();
    link.append(icon, label);
    return link;
  }

  function addActions(quoteLink) {
    const actions = document.createElement('div');
    actions.className = 'cards-lower-actions';
    quoteLink.classList.add('cards-arrow');
    quoteLink.before(actions);
    actions.append(quoteLink, callLink());
  }

  function reviewBadge(className) {
    const badge = document.createElement('a');
    badge.className = className;
    badge.href = 'https://maps.google.com/?cid=8844115001650385511';
    badge.target = '_blank';
    badge.rel = 'noopener noreferrer';
    badge.innerHTML = '<strong>4.7 ★</strong> from 80 Google reviews';
    return badge;
  }

  function quoteButton() {
    const link = hero.querySelector('a[href="/contact/"]').cloneNode(true);
    link.className = 'button button-blue cards-arrow';
    return link;
  }

  const number = index => String(index + 1).padStart(2, '0');
  const serviceCards = [...serviceGrid.querySelectorAll('.full-flip-card')];
  const heroContent = hero.querySelector('.wrap');
  if (!heroContent.querySelector('[aria-label="Breadcrumb"]')) {
    heroContent.insertAdjacentHTML('afterbegin', '<nav class="p1-crumb" aria-label="Breadcrumb"><a href="/">Home</a> / <span aria-current="page">Services</span></nav>');
  }
  accentEnding(hero.querySelector('h1'), materialPage ? 'in kokomo.' : fenceHub ? 'for the way you use your yard.' : comparePage ? 'chain-link fences.' : workPage ? 'photos.' : areaPage ? 'north central indiana.' : kokomoPage ? 'for the yard you use.' : tiptonPage ? 'with your property.' : marionPage ? 'for your marion yard.' : frankfortPage ? 'homes and yards.' : aboutPage ? 'your fence plan.' : detail?.heroAccent ?? 'needs next.');
  addActions(hero.querySelector('a[href="/contact/"]'));
  const heroCopy = document.createElement('div');
  heroCopy.className = 'services-hero-copy';
  heroCopy.append(...heroContent.children);
  const breadcrumb = heroCopy.querySelector('[aria-label="Breadcrumb"]');
  const context = document.createElement('div');
  context.className = 'services-hero-context';
  context.innerHTML = '<span class="services-hero-facts"><i aria-hidden="true"></i><span>Since 2001</span><span>Owner operators</span><span>Kokomo, Indiana</span></span>';
  breadcrumb.before(context);
  context.append(breadcrumb);

  const showcase = document.createElement('figure');
  showcase.className = 'services-showcase';
  heroContent.append(heroCopy, showcase);
  if (detail || fencePage || editorialPage) {
    const photo = document.createElement('img');
    const fencePhoto = {
      '/fences/privacy-fence': ['/assets/replacement-new.jpg', 'Wood privacy fence around a residential yard at dusk'],
      '/fences/wood-fence': ['/assets/wood.jpg', 'Cedar fence along a residential lawn'],
      '/fences/vinyl-fence': ['/assets/vinyl.jpg', 'White vinyl fence around a shaded lawn'],
      '/fences/aluminum-fence': ['/assets/aluminum.jpg', 'Black ornamental aluminum fence around a backyard pool'],
      '/fences/chain-link-fence': ['/assets/chainlink.jpg', 'Black chain-link fence and walk gate enclosing a residential yard'],
      '/fences': ['/assets/aluminum.jpg', 'Ornamental aluminum fencing around a backyard pool'],
      '/compare-fences': ['/assets/compare-new.jpg', 'Ornamental aluminum pickets beside a yard with fall foliage'],
      '/resources/photo-gallery': ['/assets/marion.jpg', 'Horizontal wood fence around a backyard patio'],
      '/indiana-fence-company': ['/assets/frankfort.jpg', 'Vinyl privacy fence along a landscaped yard'],
      '/indiana-fence-company/kokomo-indiana-fence-company': ['/assets/frankfort.jpg', 'Vinyl privacy fence along a landscaped yard'],
      '/indiana-fence-company/tipton-indiana-fence-company': ['/assets/tipton.jpg', 'Close-up of a horizontal wood fence in Tipton'],
      '/indiana-fence-company/marion-indiana-fence-company': ['/assets/marion.jpg', 'Horizontal wood fence beside a pool in Marion'],
      '/company/about-us': ['/assets/gallery_vinyl.jpg', 'White vinyl privacy fence bordering a garden'],
    }[path];
    [photo.src, photo.alt] = fencePhoto ?? (cityPage
      ? [cityHero?.getAttribute('src') || '/assets/'+cityDetails.image, cityHero?.alt || cityDetails.imageAlt]
      : [detail.photo, detail.alt]);
    photo.fetchPriority = 'high';
    photo.className = 'services-showcase-image is-selected';
    const caption = document.createElement('figcaption');
    const heading = document.createElement('strong');
    heading.textContent = aboutPage ? 'Owner operated since 2001.' : kokomoPage ? 'Kokomo team.' : cityPage ? 'Served from Kokomo.' : areaPage ? '11 Indiana communities.' : materialPage ? 'Look closely at' : fenceHub ? 'Fence options.' : comparePage ? 'Compare four fences.' : workPage ? 'Use a photo to explain' : serviceGrid.closest('section').querySelector('h2').textContent;
    const list = document.createElement('ul');
    const highlights = aboutPage ? ['James', 'Monica', 'Kokomo team'] : cityPage ? ['Vinyl', 'Wood', 'Ornamental aluminum', 'Chain-link'] : areaPage ? ['Kokomo', 'Westfield', 'Noblesville', '+8 more'] : workPage ? ['The view', 'The style', 'The gate detail'] : materialPage ? [...main.querySelectorAll('.story-checks strong')].map(item => item.textContent) : fenceHub || comparePage ? ['Vinyl', 'Wood', 'Aluminum', 'Chain-Link'] : serviceCards.map(card => card.querySelector('.flip-front h3').textContent);
    highlights.forEach(label => {
      const item = document.createElement('li');
      const mark = document.createElement('span');
      mark.setAttribute('aria-hidden', 'true');
      mark.textContent = '✓';
      item.append(mark, label);
      list.append(item);
    });
    caption.append(heading, list);
    showcase.append(photo, reviewBadge('services-showcase-rating'), caption);
  } else {
    setupServicesShowcase();
  }

  function setupServicesShowcase() {
    const shortcuts = document.createElement('nav');
    shortcuts.className = 'services-shortcuts';
    shortcuts.setAttribute('aria-label', 'Fence services');
    showcase.innerHTML = `
      <button type="button" class="services-showcase-pause playback-control" aria-label="Pause service slideshow"></button>
      <figcaption><span class="services-showcase-count"></span><strong></strong><span class="services-showcase-bars" aria-hidden="true"></span></figcaption>`;
    showcase.prepend(reviewBadge('services-showcase-rating'));
    const caption = showcase.querySelector('figcaption');
    const count = caption.querySelector('.services-showcase-count');
    const title = caption.querySelector('strong');
    const bars = caption.querySelector('.services-showcase-bars');
    const pause = showcase.querySelector('.services-showcase-pause');
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    let currentService = 0;
    const showcaseEntries = serviceCards.map((card, index) => {
      const link = card.querySelector('.flip-cta').cloneNode(false);
      link.removeAttribute('class');
      const image = card.querySelector('.flip-front img').cloneNode(false);
      if (index === 0) {
        image.src = '/assets/foundation.jpg';
        image.alt = 'Steel posts set during a fence installation';
      }
      image.loading = 'eager';
      image.className = 'services-showcase-image';
      const thumbnail = image.cloneNode(false);
      thumbnail.alt = '';
      thumbnail.className = 'services-shortcut-thumbnail';
      const badge = document.createElement('span');
      badge.className = 'services-shortcut-number';
      badge.setAttribute('aria-hidden', 'true');
      badge.textContent = number(index);
      const label = card.querySelector('.flip-front h3').textContent.trim();
      const text = document.createElement('span');
      text.textContent = label;
      text.className = 'services-shortcut-label';
      link.append(thumbnail, badge, text);
      shortcuts.append(link);
      showcase.prepend(image);
      const bar = document.createElement('span');
      const progress = document.createElement('i');
      bar.append(progress);
      bars.append(bar);
      link.addEventListener('pointerenter', event => {
        if (event.pointerType === 'mouse') selectService(index);
      });
      link.addEventListener('focus', () => selectService(index));
      progress.addEventListener('animationend', () => {
        if (currentService === index && !reducedMotion.matches) selectService((index + 1) % serviceCards.length);
      });
      return { link, image, bar, label };
    });

    function selectService(index) {
      currentService = index;
      showcaseEntries.forEach(({ link, image, bar }, position) => {
        const selected = position === index;
        link.classList.toggle('is-selected', selected);
        image.classList.toggle('is-selected', selected);
        image.setAttribute('aria-hidden', String(!selected));
        bar.classList.toggle('is-selected', selected);
        bar.classList.toggle('is-past', position < index);
      });
      count.textContent = `${number(index)} / ${number(showcaseEntries.length - 1)}`;
      title.textContent = showcaseEntries[index].label;
    }

    pause.addEventListener('click', () => {
      const paused = hero.classList.toggle('services-showcase-paused');
      pause.setAttribute('aria-label', paused ? 'Resume service slideshow' : 'Pause service slideshow');
    });
    function updateShowcaseMotion() { pause.hidden = reducedMotion.matches; }
    reducedMotion.addEventListener('change', updateShowcaseMotion);
    updateShowcaseMotion();
    new IntersectionObserver(([entry]) => {
      hero.classList.toggle('services-showcase-in-view', entry.isIntersecting);
    }).observe(showcase);
    heroCopy.append(shortcuts);
    selectService(0);
  }

  const hover = matchMedia('(hover: hover) and (pointer: fine)');
  function prepareCards(grid, label) {
    const isScope = detail && grid === serviceGrid;
    const photoControlNeeded = isScope || materialPage || editorialPage;
    const section = grid.closest('section');
    if (isScope) section.id = detail.scopeId;
    section.classList.add('services-card-list');
    const heading = section.querySelector('.p1-heading');
    sectionLabel(heading, label);
    if (grid === fenceGrid && !fencePage && !editorialPage) {
      const compare = document.createElement('a');
      compare.className = 'text-link cards-arrow services-compare';
      compare.href = '/compare-fences/';
      compare.textContent = 'Compare Fence Options';
      heading.append(compare);
    }

    grid.querySelectorAll('.full-flip-card').forEach((card, index) => {
      card.classList.add('services-flip-card');
      card.removeAttribute('tabindex');
      card.removeAttribute('aria-expanded');
      card.setAttribute('aria-label', card.querySelector('.flip-front h3').textContent);
      const front = card.querySelector('.flip-front');
      const back = card.querySelector('.flip-back');
      if (isScope) {
        const backdrop = front.querySelector('img').cloneNode(false);
        backdrop.className = 'installation-scope-backdrop';
        backdrop.alt = '';
        backdrop.setAttribute('aria-hidden', 'true');
        back.prepend(backdrop);
      }
      if (isScope && !back.querySelector('.flip-cta')) {
        const quoteLink = quoteButton();
        quoteLink.classList.add('flip-cta');
        back.append(quoteLink);
      }
      const hint = front.querySelector('.flip-hint');
      const open = document.createElement('button');
      open.className = 'flip-hint services-flip-open cards-arrow';
      open.type = 'button';
      open.textContent = hint.textContent.replace('↻', '').trim();
      open.setAttribute('aria-label', `${open.textContent} — ${card.getAttribute('aria-label')}`);
      hint.replaceWith(open);
      const returnHint = back.querySelector('.flip-return');
      const close = document.createElement('button');
      close.type = 'button';
      close.className = 'services-flip-return';
      close.setAttribute('aria-label', returnHint.textContent.replace('↻', '').trim());
      close.textContent = '↻';
      returnHint.replaceWith(close);
      back.querySelector('.flip-cta')?.classList.add('cards-arrow');
      const panelId = `services-${grid === serviceGrid ? 'work' : 'material'}-${index + 1}`;
      back.id = panelId;
      open.setAttribute('aria-controls', panelId);
      const photoControl = photoControlNeeded ? open.cloneNode(false) : null;
      if (photoControl) {
        photoControl.className = 'services-flip-return installation-scope-turn';
        photoControl.textContent = '↻';
        photoControl.setAttribute('aria-label', 'Flip ' + card.getAttribute('aria-label'));
        front.append(photoControl);
      }
      [front, back].forEach(face => {
        const badge = document.createElement('span');
        badge.className = 'services-flip-number';
        badge.setAttribute('aria-hidden', 'true');
        badge.textContent = number(index);
        face.prepend(badge);
      });
      let pinned = false;
      let hovering = false;

      function flip(showBack, focus = false) {
        const visible = showBack ? back : front;
        const hidden = showBack ? front : back;
        visible.inert = false;
        card.classList.toggle('is-flipped', showBack);
        open.setAttribute('aria-expanded', String(showBack));
        photoControl?.setAttribute('aria-expanded', String(showBack));
        if (focus) (showBack ? close : open).focus({ preventScroll: true });
        hidden.inert = true;
      }

      flip(false);
      card.addEventListener('click', event => {
        if (event.target.closest('a')) return;
        event.stopImmediatePropagation();
        if (front.contains(event.target)) {
          pinned = true;
          flip(true, true);
        } else if (close.contains(event.target)) {
          pinned = false;
          flip(false, true);
        }
      }, true);
      card.addEventListener('pointerenter', event => {
        hovering = hover.matches && event.pointerType === 'mouse';
        if (hovering && !front.contains(document.activeElement)) flip(true);
      });
      card.addEventListener('pointerleave', () => {
        hovering = false;
        if (!pinned && !back.contains(document.activeElement)) flip(false);
      });
      back.addEventListener('focusout', event => {
        if (!hovering && !pinned && !back.contains(event.relatedTarget)) flip(false);
      });
    });
  }

  if (!expandableCatalogs) {
    prepareCards(serviceGrid, materialPage ? 'Start with the yard' : detail ? 'The scope' : 'Services');
    prepareCards(fenceGrid, materialPage ? { 'chain-link': 'Components', aluminum: 'Heights', wood: 'Board patterns', vinyl: 'Vinyl styles', privacy: 'Privacy styles' }[material] : 'Fence options');
  }
  if (editorialPage && !expandableCatalogs) {
    accentEnding(serviceGrid.closest('section').querySelector('h2'), areaPage ? 'our service area.' : comparePage ? 'whole project.' : 'a project scope.');
    accentEnding(fenceGrid.closest('section').querySelector('h2'), areaPage ? 'central indiana yards.' : comparePage ? 'fence option.' : 'fence options.', areaPage ? 'area-blue' : comparePage ? 'compare-blue' : 'work-blue');
    const photos = {
      '/fences/privacy-fence/': ['gallery_vinyl.jpg', 'White privacy fence bordering a flower bed'],
      '/fences/vinyl-fence/': ['vinyl.jpg', 'White vinyl fence around a shaded backyard'],
      '/fences/wood-fence/': ['wood.jpg', 'Cedar fence along a residential lawn'],
      '/fences/aluminum-fence/': ['compare-new.jpg', 'Ornamental fence with red fall foliage'],
      '/fences/chain-link-fence/': ['chainlink.jpg', 'Chain-link fence and gate enclosing a residential yard'],
    };
    for (const card of fenceGrid.querySelectorAll('.services-flip-card')) {
      const photo = photos[card.querySelector('.flip-cta')?.getAttribute('href')];
      if (!photo) continue;
      const image = card.querySelector('.flip-front img');
      image.src = `/assets/${photo[0]}`;
      image.alt = photo[1];
    }
  }

  function addYardPhotoViewer(figure) {
    const photo = figure.querySelector('img');
    const caption = figure.querySelector('figcaption');
    const viewer = document.createElement('dialog');
    viewer.className = 'service-yard-viewer';
    viewer.setAttribute('aria-label', 'Yard photo viewer');
    viewer.innerHTML = `
      <button type="button" class="service-yard-close" aria-label="Close photo" autofocus>×</button>
      <button type="button" class="service-yard-zoom" aria-label="Zoom photo" aria-pressed="false"><img alt=""></button>
      <p class="service-yard-viewer-caption"></p>`;
    viewer.querySelector('p').textContent = caption.textContent.trim();
    const zoom = viewer.querySelector('.service-yard-zoom');
    const fullPhoto = zoom.querySelector('img');
    const launch = document.createElement('button');
    launch.type = 'button';
    launch.className = 'service-yard-expand';
    launch.setAttribute('aria-label', 'View the photo larger');
    launch.setAttribute('aria-haspopup', 'dialog');
    launch.innerHTML = '<span aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></span>';
    figure.append(launch);
    document.body.append(viewer);

    launch.addEventListener('click', () => {
      fullPhoto.src = photo.currentSrc || photo.src;
      fullPhoto.alt = photo.alt;
      viewer.showModal();
    });
    zoom.addEventListener('click', event => {
      const zoomIn = zoom.getAttribute('aria-pressed') === 'false';
      const bounds = fullPhoto.getBoundingClientRect();
      const insidePhoto = event.detail && event.target === fullPhoto;
      fullPhoto.style.transformOrigin = zoomIn && insidePhoto
        ? `${(event.clientX - bounds.left) / bounds.width * 100}% ${(event.clientY - bounds.top) / bounds.height * 100}%`
        : 'center';
      zoom.setAttribute('aria-pressed', String(zoomIn));
    });
    viewer.querySelector('.service-yard-close').addEventListener('click', () => viewer.close());
    viewer.addEventListener('click', event => {
      if (event.target === viewer) viewer.close();
    });
    viewer.addEventListener('close', () => zoom.setAttribute('aria-pressed', 'false'));
  }

  if (fenceHub) {
    function icon(path, className) {
      const badge = document.createElement('span');
      badge.className = className;
      badge.setAttribute('aria-hidden', 'true');
      badge.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`;
      return badge;
    }

    const eye = 'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7zm13 0a3 3 0 1 0-6 0 3 3 0 0 0 6 0';
    const needs = main.querySelector('.hub-need');
    needs.classList.add('service-problem-centered');
    const needsHeading = needs.querySelector('.hub-section-heading');
    needsHeading.classList.add('p1-heading');
    sectionLabel(needsHeading, 'Start with the yard');
    accentEnding(needsHeading.querySelector('h2'), 'to change outside?');
    const needIcons = [
      'M3 3l18 18M10 5a13 13 0 0 1 12 7 15 15 0 0 1-4 4M6 6a17 17 0 0 0-4 6s3.6 7 10 7a11 11 0 0 0 4-.8M10 10a3 3 0 0 0 4 4',
      'M9 15c1-1 2-3 3-3s2 2 3 3 3 2 3 4c0 2-4 2-6 1-2 1-6 1-6-1 0-2 2-3 3-4zM6 9c0 3-4 3-4 0s4-3 4 0zm6-3c0 3-4 3-4 0s4-3 4 0zm6 1c0 3-4 3-4 0s4-3 4 0zm4 4c0 3-4 3-4 0s4-3 4 0z',
      eye,
    ];
    const needsGrid = needs.querySelector('.hub-need-grid');
    needsGrid.classList.add('p1-flow');
    needsGrid.querySelectorAll('article').forEach((card, index) => {
      card.prepend(icon(needIcons[index], 'services-step-icon'));
      card.querySelector('a').classList.add('cards-arrow');
    });

    const diagrams = main.querySelector('#explore-fence-details');
    const diagramsHeading = diagrams.querySelector('.fence-chooser-heading');
    sectionLabel(diagramsHeading, 'Inside the fence');
    accentEnding(diagramsHeading.querySelector('h2'), 'into your fence.', 'fence-hub-blue');
    const guideNote = document.createElement('small');
    guideNote.className = 'fence-hub-guide-note';
    guideNote.textContent = 'Illustrative component guide. Confirm the specified system in your quote.';
    diagramsHeading.querySelector('p').append(guideNote);
    const materials = [
      ['Vinyl panels and steel posts', 'vinyl-steel-post-cutaway.webp', 'Vinyl panel cutaway with a galvanized steel post'],
      ['Cedar board and steel support', 'cedar-steel-post-cutaway.webp', 'Cedar fence cutaway with steel post support'],
      ['Aluminum pickets and I-beam posts', 'aluminum-ibeam-post-cutaway.webp', 'Aluminum fence cutaway with I-beam posts'],
      ['Chain-link mesh and steel framework', 'chain-link-steel-post-cutaway.webp?rev=black-finish', 'Black chain-link fence cutaway with steel framework'],
    ];
    diagrams.querySelectorAll('.fence-preview-card').forEach((card, index) => {
      const [description, asset, alt] = materials[index];
      const image = card.querySelector('img');
      image.src = '/assets/' + asset;
      image.alt = alt;
      const illustration = document.createElement('div');
      illustration.className = 'fence-hub-illustration';
      image.before(illustration);
      illustration.append(image);
      card.setAttribute('aria-label', `${card.querySelector('strong').textContent}: explore the fence details`);
      const linkText = card.querySelector('small');
      const detail = document.createElement('small');
      detail.className = 'fence-hub-component';
      detail.textContent = description;
      linkText.before(detail);
      linkText.className = 'fence-hub-guide-link cards-arrow';
      card.querySelector('.preview-arrow')?.remove();
    });

    const comparison = main.querySelector('.hub-compare');
    comparison.id = 'compare-the-everyday-difference';
    const comparisonHeading = comparison.querySelector('.hub-section-heading');
    sectionLabel(comparisonHeading, 'Compare');
    accentEnding(comparisonHeading.querySelector('h2'), 'everyday difference.');
    const comparisonScroll = comparison.querySelector('.comparison-scroll');
    comparison.querySelector('a').classList.add('cards-arrow');
    const table = comparisonScroll.querySelector('table');
    table.setAttribute('role', 'table');
    table.setAttribute('aria-label', 'Fence material comparison');
    table.querySelector('tbody').setAttribute('role', 'rowgroup');
    const columns = [...table.querySelectorAll('thead th')].map(cell => cell.textContent);
    const materialIcons = ['M5 5h14l1 1v12l-1 1H5l-1-1V6zM8 5v14M12 5v14M16 5v14', 'M5 20V7l2-2 2 2v13M10 20V6l2-2 2 2v14M15 20V7l2-2 2 2v13', 'M3 8h18M3 16h18M6 4v16M10 4v16M14 4v16M18 4v16', 'M4 4l16 16M4 12l8 8M12 4l8 8M20 4L4 20M12 4L4 12M20 12l-8 8'];
    const careIcon = 'M14.7 6.3a4 4 0 0 0 5 5L21 13l-8 8-3-3 8-8-1.3-1.3a4 4 0 0 0-5-5L13 2zM3 21l6-6';
    table.querySelectorAll('tbody tr').forEach((row, index) => {
      row.setAttribute('role', 'row');
      const paths = [materialIcons[index], eye, careIcon];
      [...row.cells].forEach((cell, column) => {
        cell.setAttribute('role', column ? 'cell' : 'rowheader');
        const copy = document.createElement('span');
        copy.append(...cell.childNodes);
        if (column) {
          const label = document.createElement('small');
          label.className = 'fence-hub-table-label';
          label.textContent = columns[column];
          label.setAttribute('aria-hidden', 'true');
          copy.prepend(label);
        }
        const content = document.createElement('span');
        content.className = 'fence-hub-table-content';
        content.append(icon(paths[column], 'fence-hub-table-icon'), copy);
        cell.append(content);
      });
    });

    const install = main.querySelector('.hub-install');
    install.classList.add('p1-problem');
    install.id = 'fence-installation-details';
    const installWrap = install.querySelector('.wrap');
    const installCopy = installWrap.querySelector('div');
    const installHeading = document.createElement('div');
    installHeading.className = 'p1-heading';
    installHeading.append(installCopy.querySelector('h2'), installCopy.querySelector('.lead'));
    sectionLabel(installHeading, 'The installation');
    accentEnding(installHeading.querySelector('h2'), 'the visible fence.', 'fence-hub-blue');
    installWrap.prepend(installHeading);
    installCopy.classList.add('p1-flow');
    const details = [
      ['Foundation', 'Posts set for the system.', 'M12 3v18m-4-4h8M7 11h10M9 7h6M8 21h8'],
      ['Gates', 'Planned before the line is final.', 'M4 5h16v14H4zm8 0v14m-3-7h1m4 0h1'],
    ];
    installCopy.querySelectorAll('p').forEach((paragraph, index) => {
      const [label, heading, path] = details[index];
      const row = document.createElement('article');
      const tag = document.createElement('strong');
      const title = document.createElement('h3');
      tag.textContent = label;
      title.textContent = heading;
      paragraph.before(row);
      row.append(icon(path, 'service-yard-row-icon'), tag, title, paragraph);
    });
    const photo = install.querySelector('figure');
    photo.classList.add('p1-feature-image');
    const captionIcon = document.createElement('span');
    captionIcon.className = 'installation-yard-icon';
    captionIcon.setAttribute('aria-hidden', 'true');
    photo.querySelector('figcaption').prepend(captionIcon);
    addYardPhotoViewer(photo);

    const timeline = main.querySelector('.hub-process');
    timeline.classList.add('service-how-section');
    timeline.querySelector('.hub-section-heading').classList.add('p1-heading');
    timeline.querySelector('ol').classList.add('p1-steps');
    accentEnding(timeline.querySelector('h2'), 'to installed fence.', 'fence-hub-blue');
    accentEnding(serviceGrid.closest('section').querySelector('h2'), 'a new fence.');
  }

  if (detail) {
    serviceGrid.classList.add('installation-scope-grid');
    problem.id = 'start-with-the-yard';
    sectionLabel(problem.querySelector('.p1-heading'), 'Start with the yard');
    const yardIcons = [
      '<path d="M3 21V10l9-6 9 6v11M3 14h18M8 14v7M16 14v7"/>',
      '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
      '<path d="M4 12l5 5L20 6"/>',
    ];
    problem.querySelectorAll('.p1-flow article').forEach((row, index) => {
      const icon = document.createElement('span');
      icon.className = 'service-yard-row-icon';
      icon.setAttribute('aria-hidden', 'true');
      icon.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${yardIcons[index]}</svg>`;
      row.prepend(icon);
    });
    if (detail.yardUsesHeroPhoto) {
      const yardPhoto = problem.querySelector('.p1-feature-image img');
      yardPhoto.src = detail.photo;
      yardPhoto.alt = detail.alt;
    }
    const eye = document.createElement('span');
    eye.className = 'installation-yard-icon';
    eye.setAttribute('aria-hidden', 'true');
    problem.querySelector('figcaption').prepend(eye);
    addYardPhotoViewer(problem.querySelector('.p1-feature-image'));
    const decisions = main.querySelector('.p1-decision');
    decisions.id = detail.decisionId;
    sectionLabel(decisions.querySelector('.p1-heading'), detail.decisionLabel);
    accentEnding(decisions.querySelector('h2'), detail.decisionAccent);
    if (detail.decisionPhoto) {
      const photo = decisions.querySelector('.p1-feature-image img');
      photo.src = detail.decisionPhoto;
      photo.alt = 'Cedar privacy fence along a residential yard';
    }
    const choices = decisions.querySelector('.p1-choice-list');
    const rows = [...choices.querySelectorAll('article')];
    const titles = rows.map(row => row.querySelector('h3').textContent);
    const indicator = document.createElement('div');
    indicator.className = 'service-decision-indicator';
    indicator.innerHTML = '<span class="service-decision-count"></span><span class="service-decision-title"></span><span class="service-decision-markers" aria-hidden="true"></span><button type="button" class="service-decision-pause playback-control" aria-label="Pause automatic highlighting" aria-pressed="false"></button>';
    decisions.querySelector('.p1-feature-image').append(indicator);
    const count = indicator.querySelector('.service-decision-count');
    const title = indicator.querySelector('.service-decision-title');
    const markers = indicator.querySelector('.service-decision-markers');
    const pause = indicator.querySelector('button');
    const motion = matchMedia('(prefers-reduced-motion: no-preference)');
    let active = -1;

    function highlight(index) {
      if (index === active) return;
      rows[active]?.classList.remove('is-highlighted');
      markers.children[active]?.classList.remove('is-current');
      active = index;
      rows[active].classList.add('is-highlighted');
      markers.children[active].classList.add('is-current');
      count.textContent = `${String(index + 1).padStart(2, '0')} / ${String(rows.length).padStart(2, '0')}`;
      title.textContent = titles[index];
    }

    rows.forEach((row, index) => {
      const link = document.createElement('a');
      link.className = 'installation-decision-link';
      link.href = detail.decisionLinks[index];
      link.innerHTML = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      link.setAttribute('aria-label', `Explore ${titles[index].replace(/\.$/, '')}`);
      const progress = document.createElement('span');
      progress.className = 'service-decision-progress';
      progress.setAttribute('aria-hidden', 'true');
      row.append(link, progress);
      markers.append(document.createElement('i'));
      row.addEventListener('pointerenter', event => {
        if (event.pointerType === 'mouse') highlight(index);
      });
      row.addEventListener('focusin', () => highlight(index));
      progress.addEventListener('animationend', () => highlight((index + 1) % rows.length));
    });
    highlight(0);

    pause.addEventListener('click', () => {
      const paused = choices.classList.toggle('is-paused');
      pause.setAttribute('aria-pressed', String(paused));
      pause.setAttribute('aria-label', paused ? 'Resume automatic highlighting' : 'Pause automatic highlighting');
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => choices.classList.toggle('is-visible', entry.intersectionRatio >= .3),
        { threshold: .3 }).observe(choices);
      const pauseWhenHidden = () => { pause.hidden = !motion.matches; };
      motion.addEventListener('change', pauseWhenHidden);
      pauseWhenHidden();
    } else {
      pause.hidden = true;
    }
  }

  const process = main.querySelector('.service-problem-centered:not(.hub-need)');
  if (process) {
    process.id ||= 'start-with-the-problem';
    sectionLabel(process.querySelector('.p1-heading'), 'How we start');
    accentEnding(process.querySelector('h2'), 'the problem.');
    const panel = process.querySelector('.p1-flow');
    const icons = [
      'M21 21l-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0',
      'M3 10l9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zm6 11v-7h6v7',
      'M6 3h8l4 4v14H6zm3 10l2 2 4-4'
    ];
    panel.querySelectorAll('article').forEach((step, index) => {
      const badge = document.createElement('span');
      badge.className = 'services-step-icon';
      badge.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[index]}"/></svg>`;
      badge.setAttribute('aria-hidden', 'true');
      const rail = document.createElement('div');
      rail.className = 'services-step-rail';
      rail.setAttribute('aria-hidden', 'true');
      rail.append(`Step ${number(index)}`);
      if (index < icons.length - 1) {
        const arrow = document.createElement('span');
        arrow.className = 'services-step-arrow';
        arrow.textContent = '→';
        rail.append(arrow);
      }
      step.prepend(rail, badge);
    });

    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    panel.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse' || reducedMotion.matches) return;
      const bounds = panel.getBoundingClientRect();
      panel.style.setProperty('--services-spot-x', `${event.clientX - bounds.left}px`);
      panel.style.setProperty('--services-spot-y', `${event.clientY - bounds.top}px`);
    });
    panel.addEventListener('pointerleave', () => {
      panel.style.removeProperty('--services-spot-x');
      panel.style.removeProperty('--services-spot-y');
    });
  }

  const faq = main.querySelector('.faq-unified');
  if (faq) {
    const list = faq.querySelector('.p1-faq, .accordion, .rich-faq');
    const intro = faq.querySelector('.p1-heading, .section-header') ??
      (editorialPage ? faq.querySelector('h2')?.parentElement : null);
    if (list && intro) {
      faq.id ||= 'faq';
      const layout = document.createElement('div');
      layout.className = 'faq-layout';
      intro.before(layout);
      layout.append(intro, list);
      if (editorialPage) layout.parentElement.classList.remove('split', 'faq-stacked');
      list.classList.add('accordion');
      sectionLabel(intro, 'FAQ');
      if (comparePage) accentEnding(intro.querySelector('h2'), 'about comparing fences.', 'compare-blue');
      if (workPage) accentEnding(intro.querySelector('h2'), 'about our fence projects.', 'work-blue');
      if (areaPage) accentEnding(intro.querySelector('h2'), 'about our service area.', 'area-blue');
      if (cityPage) accentEnding(intro.querySelector('h2'), cityName.toLowerCase()+' fence services.', 'kokomo-blue');
      if (aboutPage) accentEnding(intro.querySelector('h2'), 'about ideal fence.', 'why-blue');
      intro.append(callLink(true));
      list.querySelectorAll('details').forEach((item, index) => {
        const summary = item.querySelector('summary');
        const badge = document.createElement('span');
        badge.className = 'cards-faq-number';
        badge.setAttribute('aria-hidden', 'true');
        badge.textContent = number(index);
        summary.prepend(badge);
        item.open = (!materialPage || privacy) && index === 0;
      });
    }
  }

  const quote = main.querySelector('.p1-cta');
  if (quote) {
    quote.id ||= 'quote';
    quote.classList.add('cards-closing');
    const wrap = quote.querySelector('.wrap');
    wrap.classList.add('quote-banner');
    const logo = footer.querySelector('.footer-logo');
    const footerName = document.createElement('span');
    footerName.className = 'cards-footer-name';
    footerName.append(...logo.childNodes);
    logo.append(brand.querySelector('.brand-image').cloneNode(true), footerName);
    logo.parentElement.classList.add('cards-footer-brand');
    const footerContact = footer.querySelector('.footer-grid > div:last-child');
    if (detail || fencePage || editorialPage) footerContact.querySelector('.footer-button')?.remove();
    const address = footerContact.querySelector('p');
    if (address && phone) {
      logo.parentElement.append(address);
      footerContact.querySelector('h3')?.after(phone);
    }
    const project = aluminum ? 'ornamental aluminum project.' : `${material} fencing project.`;
    accentEnding(wrap.querySelector('h2'), materialPage ? project : fenceHub ? 'yard to do.' : comparePage ? 'the options?' : workPage ? 'you like?' : areaPage ? 'address in mind?' : cityPage ? 'in '+cityName.toLowerCase()+'.' : aboutPage ? 'questions.' : detail?.quoteAccent ?? 'needs to change.');
    addActions(wrap.querySelector('a[href="/contact/"]'));
    wrap.prepend(reviewBadge('cards-closing-rating'));
    const facts = document.createElement('ul');
    facts.className = 'cards-closing-facts';
    facts.innerHTML = '<li>Since 2001</li><li>Owner operators</li><li>Kokomo, Indiana</li>';
    wrap.append(facts);
  }

  if ((detail || fencePage) && window.self === window.top && 'IntersectionObserver' in window) {
    const sectionEntrance = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        if (!target.matches(':focus-within')) target.classList.add('installation-section-arrive');
        sectionEntrance.unobserve(target);
      }
    }, { rootMargin: '0px 0px -48px' });

    const sections = fencePage ? ':scope > section:not(.p1-hero)' : ':scope > .p1-section, :scope > .p1-cta';
    main.querySelectorAll(sections).forEach(section => {
      sectionEntrance.observe(section.querySelector(':scope > .wrap') || section);
    });
    main.addEventListener('focusin', event => {
      event.target.closest('.installation-section-arrive')?.classList.remove('installation-section-arrive');
    });
  }
})();
