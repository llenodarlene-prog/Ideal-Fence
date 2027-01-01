(() => {
  const themed = document.body.classList.contains('city-card-theme');

  const slug = location.pathname.match(/^\/indiana-fence-company\/([a-z-]+)-indiana-fence-company\/?$/)?.[1];
  const city = window.locationPages?.[slug]?.name;
  const tipton = city === 'Tipton';
  const marion = city === 'Marion';
  const frankfort = city === 'Frankfort';
  const westfield = city === 'Westfield';
  const noblesville = city === 'Noblesville';
  const greentown = city === 'Greentown';
  const russiaville = city === 'Russiaville';
  const sharpsville = city === 'Sharpsville';
  const galveston = city === 'Galveston';
  const walton = city === 'Walton';
  const planningPage = city !== 'Kokomo';
  const main = document.querySelector('#main');
  const element = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };
  const sectionTitle = (container, label, accent) => {
    const heading = container.querySelector('h2');
    heading.before(element('span', 'cards-section-label', label));
    if (accent && heading.textContent.endsWith(accent)) {
      const title = heading.textContent.slice(0, -accent.length);
      heading.replaceChildren(title, element('span', '', accent));
    }
  };
  const button = (className, text) => {
    const control = element('button', className, text);
    control.type = 'button';
    return control;
  };
  const number = index => String(index + 1).padStart(2, '0');
  const icons = [
    '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="2"/>',
    '<circle cx="5" cy="18" r="2"/><circle cx="19" cy="6" r="2"/><path d="m6.5 16.5 11-9"/>',
    '<path d="M8 3v18m8-18v18M5 21h14M8 7h8M8 12h8M8 17h8"/>',
  ];
  const icon = drawing => '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+drawing+'</svg>';

  function cycle(section, group, count, duration, label, render, { hoverTarget = section, showPlayback = true } = {}) {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const playback = showPlayback ? button('playback-control ko-playback', '') : null;
    if (playback) {
      const label = section.querySelector('.cards-section-label');
      if (label) label.after(playback);
      else section.querySelector('h2').before(playback);
      playback.setAttribute('aria-controls', group.id);
    }
    let index = 0;
    let visible = false;
    let hovered = false;
    let paused = false;
    let timer;

    function sync() {
      clearTimeout(timer);
      if (playback) {
        playback.hidden = motion.matches;
        playback.setAttribute('aria-label', (paused ? 'Play ' : 'Pause ') + label);
      }
      const focused = section.contains(document.activeElement) && document.activeElement !== playback;
      const running = visible && !document.hidden && !paused && !motion.matches && !hovered && !focused;
      group.classList.toggle('is-playing', running);
      group.classList.toggle('is-paused', paused);
      if (running) timer = setTimeout(() => select((index + 1) % count), duration);
    }
    function select(next) {
      index = next;
      group.dataset.active = String(next);
      render(next);
      sync();
    }
    hoverTarget.addEventListener('pointerenter', event => {
      hovered = event.pointerType === 'mouse';
      sync();
    });
    hoverTarget.addEventListener('pointerleave', () => { hovered = false; sync(); });
    section.addEventListener('focusin', sync);
    section.addEventListener('focusout', () => queueMicrotask(sync));
    playback?.addEventListener('click', () => {
      paused = !paused;
      hovered = false;
      sync();
    });
    motion.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        sync();
      }, { threshold: .2 }).observe(group);
    }
    select(0);
    return select;
  }

  const flow = main?.querySelector('.problem-flow');
  if (!flow) return;
  const opening = flow.closest('section');
  const openingWrap = opening.querySelector('.wrap');
  const openingHead = opening.querySelector('.section-header');
  const openingCopy = opening.querySelector('.rich-two').firstElementChild;
  if (themed) {
    opening.className = 'ko-section ko-opening services-hero-divider';
    sectionTitle(openingHead, planningPage ? 'Start with the layout' : 'Start at the house', tipton ? 'useful from the start.' : marion ? 'to be enclosed.' : planningPage ? '' : 'you actually use.');
    if (!planningPage) opening.id = 'start-at-the-house';
    flow.id = planningPage ? slug+'-layout-highlights' : 'kokomo-house-timeline';
  }
  opening.classList.add('kb-sec');
  openingCopy.prepend(openingHead);
  openingWrap.replaceChildren(openingCopy, flow);
  openingWrap.classList.add('ko-split');
  flow.className = 'ko-tl';
  const rows = [...flow.children].map(row => {
    row.className = 'ko-ti';
    const dot = element('span', 'ko-td');
    dot.setAttribute('aria-hidden', 'true');
    dot.append(element('i'));
    const label = row.querySelector('span');
    const control = button('ko-timeline-select', '');
    control.setAttribute('aria-label', label.textContent);
    row.prepend(dot);
    row.append(control);
    return { row, dot, control };
  });
  const rail = element('span', 'ko-rail');
  rail.setAttribute('aria-hidden', 'true');
  rail.append(element('i'));
  flow.prepend(rail);
  function updateRail() {
    const centers = rows.map(({ row, dot }) => row.offsetTop + dot.offsetTop + dot.offsetHeight / 2);
    const first = centers[0];
    const length = centers.at(-1) - first;
    const selected = Number(flow.dataset.active);
    rail.style.setProperty('--ko-rail-top', first+'px');
    rail.style.setProperty('--ko-rail-length', length+'px');
    rail.style.setProperty('--f', length ? (centers[selected] - first) / length : 0);
  }
  const selectMoment = cycle(opening, flow, rows.length, 3200, 'yard timeline', active => {
    rows.forEach(({ row, control }, index) => {
      row.classList.toggle('is-on', index === active);
      row.classList.toggle('is-done', index < active);
      control.setAttribute('aria-pressed', String(index === active));
    });
    updateRail();
  }, { hoverTarget: flow, showPlayback: false });
  rows.forEach(({ row, control }, index) => {
    row.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') selectMoment(index);
    });
    control.addEventListener('focus', () => selectMoment(index));
    control.addEventListener('click', () => selectMoment(index));
  });
  if ('ResizeObserver' in window) new ResizeObserver(updateRail).observe(flow);
  if ('IntersectionObserver' in window) {
    opening.classList.add('is-entering');
    const entrance = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      opening.classList.add('is-in');
      entrance.disconnect();
    }, { threshold: .2 });
    entrance.observe(opening);
  }

  const patio = main.querySelector('.city-visual-plan');
  if (!patio) return;
  patio.className = 'ko-section ko-patio';
  patio.id ||= city === 'Kokomo' ? 'look-from-the-patio' : 'plan-the-line';
  const patioWrap = patio.querySelector('.wrap');
  const patioPhoto = patio.querySelector('figure');
  const patioHead = patio.querySelector('.section-header');
  const cards = patio.querySelector('.decision-grid');
  cards.className = 'ko-decisions';
  cards.id = city === 'Kokomo' ? 'kokomo-patio-choices' : (slug || 'city')+'-layout-choices';
  const photoFrame = themed ? patioPhoto : element('div');
  if (!themed) {
    const photo = patioPhoto.querySelector('img');
    photo.before(photoFrame);
    photoFrame.append(photo);
  }
  photoFrame.classList.add('ko-patio-photo');
  patioWrap.replaceChildren(patioHead, patioPhoto, cards);
  patioWrap.classList.add('ko-split');
  if (themed) {
    sectionTitle(patioHead, marion ? 'Plan the enclosure' : planningPage ? 'Plan the line' : 'Look from the patio',
      tipton ? 'Tipton application.' : marion ? 'inside the Marion fence.' : planningPage ? '' : 'places you use.');
  } else {
    patioHead.querySelector('.eyebrow')?.classList.add('cards-section-label');
  }
  const callouts = {
    Tipton: ['Screen', 'Gate access', 'Same footprint'],
    Marion: ['Privacy', 'Route', 'Open edge'],
    Kokomo: ['The view', 'The route', 'The posts'],
  };
  const choices = [...cards.children].map((card, index) => {
    const title = card.querySelector('h3').textContent;
    const callout = callouts[city]?.[index] || title;
    const marker = button('ko-marker', '');
    if (!callouts[city]) marker.classList.add('ko-marker-with-title');
    marker.setAttribute('aria-label', callout);
    marker.dataset.point = index;
    marker.append(element('span', '', callout));
    photoFrame.append(marker);
    const control = button('ko-decision', '');
    const symbol = element('span', 'ko-decision-icon');
    symbol.innerHTML = icon(icons[index]);
    const copy = element('span');
    copy.append(element('strong', '', title), element('span', '', card.querySelector('p').textContent));
    control.append(symbol, copy);
    card.replaceWith(control);
    return { control, marker };
  });
  const selectPatio = cycle(patio, cards, choices.length, 3600, city === 'Kokomo' ? 'patio highlights' : 'fence layout highlights', index => {
    choices.forEach(({ control, marker }, position) => {
      control.setAttribute('aria-pressed', String(position === index));
      marker.setAttribute('aria-pressed', String(position === index));
    });
  }, { showPlayback: !marion });
  choices.forEach(({ control, marker }, index) => {
    for (const target of [control, marker]) {
      target.addEventListener('click', () => selectPatio(index));
      target.addEventListener('focus', () => selectPatio(index));
      target.addEventListener('pointerenter', event => {
        if (event.pointerType === 'mouse' && !patio.querySelector(':focus-visible')) selectPatio(index);
      });
    }
  });

  setupPreparation();

  if (!themed) return;

  if (planningPage) setupParcelReview();
  else setupKokomoSetting();

  const supportPhoto = main.querySelector('.rich-photo');
  const support = supportPhoto.closest('section');
  support.className = 'ko-section ko-support';
  support.id = planningPage ? slug+'-compare-styles' : 'look-and-support';
  const supportWrap = support.querySelector('.wrap');
  supportWrap.className = 'wrap ko-split';
  sectionTitle(supportWrap.firstElementChild, marion ? 'Plan daily movement' : planningPage ? 'Compare styles' : 'Look and support',
    tipton ? 'a complete plan.' : marion ? 'around daily movement.' : planningPage ? '' : 'and the foundation.');
  support.querySelectorAll('.editorial-links a').forEach(link => link.classList.add('cards-arrow'));
  const supportLayout = element('div', 'ko-support-visual');
  supportPhoto.before(supportLayout);
  const image = supportPhoto.querySelector('img');
  const details = tipton ? ['Privacy around the patio', 'An open edge']
    : planningPage ? [marion ? 'Full enclosure' : 'Fence overview', 'Fence detail']
    : ['The finished look', 'The foundation', 'Single and double gates'];
  const frame = element('div', 'ko-support-frame');
  frame.id = slug+'-project-comparison';
  image.before(frame);
  frame.append(image);
  const corners = element('span', 'ko-support-corners');
  corners.setAttribute('aria-hidden', 'true');
  corners.append(element('i'), element('i'), element('i'), element('i'));
  frame.append(corners);
  const picker = element('div', 'ko-support-details');
  picker.setAttribute('role', 'group');
  const detailsTitle = element('span', 'ko-support-details-title', 'Plan the details');
  detailsTitle.id = slug+'-support-details';
  picker.setAttribute('aria-labelledby', detailsTitle.id);
  picker.append(detailsTitle);
  const drawings = [
    '<path d="M4 21V5M20 21V5M4 9h16M4 15h16"/>',
    '<path d="M7 21V8M17 21V8M5 8h4M15 8h4M3 21h18"/>',
    '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M12 4v16"/>',
  ];
  const detailButtons = details.map((label, index) => {
    const control = button('ko-support-detail', '');
    const symbol = element('span', 'ko-support-detail-icon');
    symbol.innerHTML = icon(drawings[index]);
    control.append(symbol, element('span', '', label));
    picker.append(control);
    return control;
  });
  supportLayout.append(supportPhoto, picker);
  const selectDetail = cycle(support, supportLayout, details.length, 3600, 'project details', index => {
    detailButtons.forEach((item, position) => item.setAttribute('aria-pressed', String(position === index)));
  }, { hoverTarget: supportLayout, showPlayback: false });
  detailButtons.forEach((control, index) => {
    control.addEventListener('click', () => selectDetail(index));
    control.addEventListener('focus', () => selectDetail(index));
    control.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse' && !picker.querySelector(':focus-visible')) selectDetail(index);
    });
  });

  const nearby = main.querySelector('.p1-local-neighbor');
  nearby.className = 'ko-section ko-nearby';
  nearby.id = tipton ? 'tipton-townships' : slug+'-neighborhoods';
  const nearbyWrap = nearby.querySelector('.wrap');
  const nearbyText = nearby.querySelector('.p1-neighborhood');
  const nearbyHead = nearby.querySelector('.p1-heading');
  nearbyHead.className = 'ko-nearby-head';
  nearbyText.className = 'ko-nearby-copy';
  nearbyText.prepend(nearbyHead);
  nearbyWrap.classList.add('ko-split');
  sectionTitle(nearbyHead, 'Service area', 'and nearby.');
  const locations = [...nearby.querySelectorAll('.p1-neighbor-list li')];
  const radar = city === 'Kokomo';
  const points = radar ? [[32.33, 29.71], [72.1, 24.63], [67.67, 70.29], [27.9, 75.37]]
    : tipton ? [[32, 40], [72, 35], [68, 77]] : [[32, 40], [72, 35], [68, 77], [28, 81]];
  const map = element('div', 'ko-map');
  const mapHeader = element('div', 'ko-map-header');
  const mapsLink = element('a', '', '↗ Open in Maps');
  mapsLink.href = nearby.querySelector('.local-map > a')?.href || 'https://www.google.com/maps/search/?api=1&query=Kokomo%2C%20Indiana';
  mapsLink.target = '_blank';
  mapsLink.rel = 'noopener';
  mapHeader.append(element('strong', '', city), element('span', '', tipton ? 'Tipton, IN 46072, USA' : city+', IN, USA'), mapsLink);
  const plot = element('div', 'ko-map-plot');
  plot.id = slug+'-map-plot';
  plot.setAttribute('role', 'group');
  plot.setAttribute('aria-label', 'Illustrated '+city+' service area');
  const routePaths = points.map(([x, y]) => radar ? 'M260 190 L'+ x * 5.2 +' '+ y * 3.8 : 'M50 59 L'+x+' '+y);
  const spokes = routePaths.map(path => '<path d="'+path+'"/>').join('');
  if (radar) {
    plot.classList.add('ko-radar-plot');
    plot.innerHTML = '<svg viewBox="0 0 520 380" aria-hidden="true">'+
      '<defs><linearGradient id="kokomo-radar-glow" x2="100%" y2="100%"><stop stop-color="#eab308" stop-opacity="0"/><stop offset="1" stop-color="#eab308" stop-opacity=".28"/></linearGradient></defs>'+
      [70, 130, 190].map(radius => '<circle class="ko-radar-ring" cx="260" cy="190" r="'+radius+'"/>').join('')+
      '<path class="ko-radar-sweep" d="M260 190 L260 0 A190 190 0 0 1 394 56 Z"/>'+
      spokes+'<path class="ko-map-ray" pathLength="1"/></svg>';
  } else {
    plot.innerHTML = '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">'+
      spokes+'<path class="ko-map-ray"/><ellipse cx="50" cy="59" rx="8" ry="9"/></svg>';
  }
  const ray = plot.querySelector('.ko-map-ray');
  plot.append(element('span', 'ko-map-center', '✓'));
  map.append(mapHeader, plot);
  nearby.querySelector('.local-map').replaceWith(map);
  const pins = locations.map((location, index) => {
    const name = location.textContent;
    const chip = button('ko-map-chip', name);
    const pin = button('ko-map-pin', '');
    pin.append(element('span', '', name));
    pin.style.left = points[index][0]+'%';
    pin.style.top = points[index][1]+'%';
    location.replaceChildren(chip);
    plot.append(pin);
    return { chip, pin };
  });
  function selectNeighborhood(index) {
    pins.forEach(({ chip, pin }, point) => {
      chip.setAttribute('aria-pressed', String(index === point));
      pin.setAttribute('aria-pressed', String(index === point));
    });
    const changed = ray.getAttribute('d') !== routePaths[index];
    ray.setAttribute('d', routePaths[index]);
    if (radar && changed && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      ray.getAnimations().forEach(animation => animation.cancel());
      ray.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 1000, easing: 'cubic-bezier(.45,0,.2,1)' });
    }
  }
  const selectPlace = cycle(nearby, plot, pins.length, radar ? 2800 : 3700, tipton ? 'township highlights' : 'neighborhood highlights', selectNeighborhood,
    { showPlayback: !radar });
  pins.forEach(({ chip, pin }, index) => {
    for (const target of [chip, pin]) {
      target.addEventListener('click', () => selectPlace(index));
      if (!radar) continue;
      target.addEventListener('focus', () => selectPlace(index));
      target.addEventListener('pointerenter', event => {
        if (event.pointerType === 'mouse' && !nearby.querySelector(':focus-visible')) selectPlace(index);
      });
    }
  });

  function setupKokomoSetting() {
    const section = main.querySelector('.local-setting');
    section.className = 'ko-section ko-setting ko-kokomo-setting';
    section.id = 'kokomo-local-review';
    const wrap = section.querySelector('.wrap');
    const head = section.querySelector('.local-setting-head');
    sectionTitle(head, 'Local setting', 'kind of yard.');

    const photo = section.querySelector('.kokomo-place-photo') || element('figure');
    photo.className = 'ko-setting-photo';
    const caption = element('figcaption', 'ko-location-caption', 'Kokomo, Indiana');
    const pin = element('span', 'ko-location-pin');
    pin.innerHTML = icon('<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>');
    caption.prepend(pin);
    photo.querySelector('figcaption')?.remove();
    const image = photo.querySelector('img') || photo.appendChild(element('img'));
    image.src = '/assets/kokomo-sculpture.jpg';
    image.alt = 'Kokomo letter sculpture with a red heart in downtown Kokomo';
    image.width = 960;
    image.height = 1280;
    image.loading = 'lazy';
    photo.append(caption);

    const group = section.querySelector('.local-setting-grid');
    group.className = 'ko-accordion';
    group.id = 'kokomo-setting-choices';
    const sizer = element('div', 'ko-accordion-answer-sizer');
    sizer.setAttribute('aria-hidden', 'true');
    const summaries = [];
    const panels = [...group.children].map((article, index) => {
      const detail = element('details');
      const summary = element('summary');
      const badge = element('b', '', number(index));
      badge.setAttribute('aria-hidden', 'true');
      const title = article.querySelector('h3');
      title.textContent = title.textContent.replace(/\.?$/, '.');
      const copy = article.querySelector('p');
      summary.append(badge, title);
      detail.append(summary, copy);
      article.replaceWith(detail);
      sizer.append(copy.cloneNode(true));
      summaries.push(summary);
      return detail;
    });
    group.append(sizer);
    head.append(group);
    wrap.className = 'wrap ko-split';
    wrap.replaceChildren(photo, head);

    function reserveAccordionHeight() {
      // Reserve room for the longest answer at the current column width.
      const headers = summaries.reduce((height, summary) => height + summary.getBoundingClientRect().height + 2, 0);
      const gaps = parseFloat(getComputedStyle(group).rowGap) * (panels.length - 1);
      group.style.minBlockSize = `${Math.ceil(headers + gaps + sizer.getBoundingClientRect().height)}px`;
    }
    reserveAccordionHeight();
    const resize = new ResizeObserver(reserveAccordionHeight);
    [sizer, ...summaries].forEach(node => resize.observe(node));

    const select = cycle(section, group, panels.length, 3800, 'local setting highlights', active => {
      panels.forEach((detail, index) => { detail.open = index === active; });
    }, { showPlayback: false });
    summaries.forEach((summary, index) => {
      summary.addEventListener('click', event => {
        event.preventDefault();
        select(index);
      });
      summary.addEventListener('focus', () => select(index));
      summary.addEventListener('pointerenter', event => {
        if (event.pointerType === 'mouse' && !group.querySelector(':focus-visible')) select(index);
      });
    });
  }

  function setupParcelReview() {
    const section = main.querySelector('.local-setting');
    section.className = 'ko-section ko-setting parcel-review';
    section.id = slug+'-local-review';
    const wrap = section.querySelector('.wrap');
    const head = section.querySelector('.local-setting-head');
    const reviewTitles = {
      Tipton: ['Local review', 'and the application.'],
      Marion: ['Local review', 'need different questions.'],
      Frankfort: ['Frankfort corner lots', 'a sightline check.'],
      Westfield: ['Westfield parcels', 'parcel details matter.'],
      Noblesville: ['Noblesville layouts', 'for different layouts.'],
      Greentown: ['Greentown diagram', 'for daily life.'],
      Russiaville: ['Russiaville footprint', 'a smaller footprint.'],
      Sharpsville: ['Sharpsville review', 'shapes the project.'],
      Galveston: ['Galveston planning', 'the planning question.'],
      Walton: ['Walton resources', 'own planning resources.'],
    };
    sectionTitle(head, ...(reviewTitles[city] || ['Local review']));
    const source = head.querySelector('.local-source-link');
    source.setAttribute('aria-label', source.textContent.trim());
    const sourceCopy = element('span', 'parcel-source-copy');
    sourceCopy.append(element('small', '', 'Local Source'), source.textContent.replace(/^Local Source:\s*/, ''));
    const sourceIcon = element('span', 'parcel-source-icon');
    sourceIcon.innerHTML = icon('<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8zM14 3v5h5"/>');
    const arrow = element('span', 'parcel-source-arrow', '↗');
    arrow.setAttribute('aria-hidden', 'true');
    source.replaceChildren(sourceIcon, sourceCopy, arrow);
    const template = document.querySelector('#'+slug+'-site-plan');
    const plan = template ? template.content.firstElementChild.cloneNode(true) : createReviewPhoto(section);
    const top = element('div', 'parcel-review-top');
    top.append(head, plan);
    const cards = section.querySelector('.local-setting-grid');
    cards.className = 'parcel-review-cards';
    cards.id = slug+'-setting-choices';
    const drawings = frankfort ? [
      icons[0],
      '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8zM14 3v5h5M9 13h6M9 17h4"/>',
      '<path d="M4 21V5M20 21V5M4 9h16M4 15h16M12 9v6"/>',
    ] : westfield ? [
      '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8zM14 3v5h5M9 13h6M9 17h4"/>',
      '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15"/>',
      icons[0],
    ] : noblesville ? [
      '<path d="m3 20 6-9 4 5 3-4 5 8z"/><circle cx="17" cy="6" r="2"/>',
      '<path d="M4 21V5M20 21V5M4 9h16M4 15h16M12 9v6"/>',
      '<path d="m12 3 8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6zM9 12l2 2 4-4"/>',
    ] : greentown ? [
      '<path d="m3 20 6-9 4 5 3-4 5 8z"/>',
      '<rect x="3" y="6" width="8" height="12" rx="1.5"/><path d="m13 6 8 12m0-12-8 12"/>',
      '<path d="M4 21V5M20 21V5M4 9h16M4 15h16M12 9v6"/>',
    ] : russiaville ? [
      '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
      '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
      '<rect x="3" y="9" width="13" height="8" rx="2"/><circle cx="7" cy="18" r="2"/><circle cx="14" cy="18" r="2"/><path d="M16 12h3l2 3v2h-5"/>',
    ] : sharpsville ? [
      '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15"/>',
      '<rect x="3" y="6" width="8" height="12" rx="1.5"/><path d="m13 6 8 12m0-12-8 12"/>',
      '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    ] : galveston ? [
      '<circle cx="12" cy="12" r="9"/><path d="M12 8v4l3 2"/>',
      '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
      '<path d="M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6"/>',
    ] : walton ? [
      '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
      '<path d="M4 21V5M20 21V5M4 9h16M4 15h16M12 9v6"/>',
      '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8zM14 3v5h5M9 13h6M9 17h4"/>',
    ] : marion ? [
      '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
      '<path d="M2 9c2 0 2-1.5 4-1.5S8 9 10 9s2-1.5 4-1.5S16 9 18 9s2-1.5 4-1.5M2 15c2 0 2-1.5 4-1.5S8 15 10 15s2-1.5 4-1.5S16 15 18 15s2-1.5 4-1.5"/>',
      '<path d="M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6zM9 12l2 2 4-4"/>',
    ] : [
      '<rect x="3" y="6" width="8" height="12" rx="1.5"/><rect x="13" y="6" width="8" height="12" rx="1.5"/>',
      '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15"/>',
      '<path d="M4 21V5M20 21V5M4 9h16M4 15h16M12 9v6"/>',
    ];
    const choices = [...cards.children].map((article, index) => {
      const control = button('parcel-review-choice', '');
      const symbol = element('span', 'parcel-review-symbol');
      symbol.innerHTML = icon(drawings[index]);
      const order = element('span', 'parcel-review-number', number(index));
      order.setAttribute('aria-hidden', 'true');
      control.setAttribute('aria-controls', plan.id);
      control.append(symbol, order, element('strong', '', article.querySelector('h3').textContent),
        element('span', 'parcel-review-body', article.querySelector('p').textContent));
      article.replaceWith(control);
      return control;
    });
    wrap.replaceChildren(top, cards);
    const labels = [...plan.querySelector('.parcel-plan-states').children];
    const select = cycle(section, cards, choices.length, frankfort ? 5200 : 5600, 'parcel plan highlights', active => {
      plan.dataset.step = active;
      choices.forEach((control, index) => {
        control.setAttribute('aria-pressed', String(index === active));
        labels[index].classList.toggle('is-active', index === active);
      });
    }, { hoverTarget: cards, showPlayback: false });
    choices.forEach((control, index) => {
      control.addEventListener('click', () => select(index));
      control.addEventListener('focus', () => select(index));
      control.addEventListener('pointerenter', event => {
        if (event.pointerType === 'mouse' && !cards.querySelector(':focus-visible')) select(index);
      });
    });
  }

  function createReviewPhoto(section) {
    const existing = section.querySelector('figure');
    const figure = existing || element('figure');
    const photo = existing ? figure.querySelector('img') : patioPhoto.querySelector('img').cloneNode(false);
    figure.className = 'parcel-review-image';
    const frame = element('div', 'parcel-photo-frame');
    frame.append(photo);
    figure.prepend(frame);
    if (!planningPage && !figure.querySelector('figcaption')) {
      figure.append(element('figcaption', 'parcel-photo-caption', 'Kokomo, Indiana'));
    }
    if (!planningPage) {
      const fallback = () => {
        photo.src = '/assets/gallery_vinyl.jpg';
        photo.alt = 'Vinyl privacy fence bordering a garden';
        const caption = figure.querySelector('.parcel-photo-caption');
        if (caption) caption.textContent = 'Kokomo fence project';
      };
      if (photo.complete && !photo.naturalWidth) fallback();
      else photo.addEventListener('error', fallback, { once: true });
    }
    const panel = element('div', 'parcel-site-plan parcel-photo-plan');
    panel.id = slug+'-parcel-plan';
    const header = element('div', 'parcel-plan-header');
    header.setAttribute('aria-hidden', 'true');
    const dots = element('span', 'parcel-plan-dots');
    dots.append(element('i'), element('i'), element('i'));
    const states = element('span', 'parcel-plan-states');
    const count = section.querySelector('.local-setting-grid').children.length;
    for (let index = 0; index < count; index++) states.append(element('span', '', number(index)));
    header.append(dots, element('strong', '', planningPage ? 'Project photo' : 'Local setting'), states);
    panel.append(header, figure);
    return panel;
  }

  function setupPreparation() {
    const prep = main.querySelector('.city-prep');
    prep.className = 'ko-section ko-prep';
    const prepWrap = prep.querySelector('.wrap');
    const prepLayout = prep.querySelector('.rich-two');
    const prepCopy = prepLayout.firstElementChild;
    const prepHead = prep.querySelector('.section-header');
    const checklist = prep.querySelector('.editorial-steps');
    prepCopy.prepend(prepHead);
    prepWrap.replaceChildren(prepCopy, checklist);
    prepWrap.classList.add('ko-split');
    prep.id = tipton ? 'tipton-application' : marion ? 'marion-fence-sketch' : city === 'Kokomo' ? 'before-the-quote' : slug+'-quote-prep';
    const prepAccent = tipton ? 'Tipton fence application?' : marion ? 'fence sketch show?' : city === 'Kokomo' ? 'Kokomo fence quote?' : '';
    sectionTitle(prepHead, tipton ? 'The application' : marion ? 'The fence sketch' : 'Before the quote', prepAccent);
    checklist.id = tipton ? 'tipton-application-checklist' : marion ? 'marion-sketch-checklist' : slug+'-quote-checklist';
    checklist.className = 'ko-checklist';
    const steps = [...checklist.children].map((row, index) => {
      const control = button('ko-checklist-step', '');
      const badge = row.querySelector('span');
      badge.setAttribute('aria-hidden', 'true');
      const check = element('span', 'ko-checklist-tick');
      check.innerHTML = icon('<path d="m5 12 5 5 9-10" stroke-width="3"/>');
      badge.replaceChildren(element('b', '', number(index)), check);
      const copy = element('span', 'ko-checklist-copy', row.querySelector('p').textContent);
      control.append(badge, copy);
      row.replaceChildren(control);
      return { control, badge };
    });
    function updateChecklistRail() {
      const top = checklist.getBoundingClientRect().top;
      const centers = steps.map(({ badge }) => {
        const rect = badge.getBoundingClientRect();
        return rect.top + rect.height / 2 - top;
      });
      const length = centers.at(-1) - centers[0];
      checklist.style.setProperty('--ko-check-top', centers[0]+'px');
      checklist.style.setProperty('--ko-check-length', length+'px');
      checklist.style.setProperty('--ko-check-progress', length ? (centers[Number(checklist.dataset.active)] - centers[0]) / length : 0);
    }
    const selectStep = cycle(prep, checklist, steps.length, 2600, 'quote checklist highlights', active => {
      updateChecklistRail();
      steps.forEach(({ control }, index) => {
        control.classList.toggle('is-complete', index < active);
        control.setAttribute('aria-pressed', String(index === active));
      });
    }, { hoverTarget: checklist, showPlayback: false });
    steps.forEach(({ control }, index) => {
      control.addEventListener('click', () => selectStep(index));
      control.addEventListener('focus', () => selectStep(index));
      control.addEventListener('pointerenter', event => {
        if (event.pointerType === 'mouse' && !checklist.querySelector(':focus-visible')) selectStep(index);
      });
    });
    if ('ResizeObserver' in window) {
      const observer = new ResizeObserver(updateChecklistRail);
      steps.forEach(({ control }) => observer.observe(control));
    }
    const contact = main.querySelector('.service-facts');
    const alignment = contact.closest('section');
    alignment.id = slug+'-aligned-plan';
    alignment.className = 'ko-section city-plan-alignment';
    prep.after(alignment);
    const wrap = alignment.querySelector('.wrap');
    wrap.className = 'wrap ko-split';
    const planCopy = {
      Tipton: ['and application aligned.', ['Layout', 'Quote', 'Application']],
      Marion: ['a clear purpose.', ['Fence line', 'Access routes', 'Gates']],
      Frankfort: ['', ['Ground', 'Daily access', 'Proposal']],
      Westfield: ['you can use.', ['Yard', 'Placement rules', 'Quote']],
      Noblesville: ['section a job.', ['View', 'Routes', 'Purpose']],
      Greentown: ['the whole decision.', ['Materials', 'Gates', 'Approvals']],
      Russiaville: ['daily life easier.', ['Useful space', 'Care', 'Access']],
      Sharpsville: ['the project timeline.', ['Homeowner', 'Installer', 'Review office']],
      Galveston: ['yard problem first.', ['The problem', 'The plan', 'The quote']],
      Walton: ['worth its footage.', ['Area to enjoy', 'Work outward', 'Footage']],
    };
    const [accent, labels] = planCopy[city] || ['', ['Layout', 'Quote', 'Scope']];
    sectionTitle(wrap.firstElementChild, westfield ? 'Fit the space' : 'One job, one plan', accent);
    const preview = element('div');
    const board = element('div', 'city-plan-cards');
    board.id = slug+'-plan-documents';
    board.setAttribute('aria-hidden', 'true');
    board.append(...labels.map(label => element('div', 'city-plan-document', label)));
    contact.before(preview);
    preview.append(board, contact);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        board.classList.toggle('is-in-view', entry.intersectionRatio >= .2);
      }, { threshold: .2 }).observe(board);
    } else {
      board.classList.add('is-in-view');
    }
    const contactNumber = contact.querySelector('a');
    contactNumber.insertAdjacentHTML('afterbegin', icon('<path d="M6 3H4a1 1 0 0 0-1 1 17 17 0 0 0 17 17 1 1 0 0 0 1-1v-2l-5-2-2 2a13 13 0 0 1-8-8l2-2z"/>'));
  }
})();
