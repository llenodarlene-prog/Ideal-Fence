(() => {
  if (!document.body.classList.contains('why-card-theme')) return;

  const main = document.querySelector('#main');
  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };
  const button = (className, text) => {
    const node = make('button', className, text);
    node.type = 'button';
    return node;
  };
  function title(container, label, accent) {
    const heading = container.querySelector('h2');
    heading.before(make('span', 'cards-section-label', label));
    if (!heading.textContent.endsWith(accent)) return;
    const prefix = heading.textContent.slice(0, -accent.length);
    heading.replaceChildren(prefix, make('span', 'why-accent', accent));
  }

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const pin = '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>';
  function symbol(className, drawing) {
    const node = make('span', className);
    node.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${drawing}</svg>`;
    return node;
  }

  function cycleHighlights(root, count, duration, render) {
    let index = 0;
    let visible = false;
    let hovered = false;
    let timer;
    function sync() {
      clearTimeout(timer);
      const running = visible && !hovered && !root.contains(document.activeElement) && !motion.matches && !document.hidden;
      root.classList.toggle('is-playing', running);
      if (running) timer = setTimeout(() => choose((index + 1) % count), duration);
    }
    function choose(next) {
      index = next;
      render(next);
      sync();
    }
    root.addEventListener('pointerenter', event => { hovered = event.pointerType === 'mouse'; sync(); });
    root.addEventListener('pointerleave', () => { hovered = false; sync(); });
    root.addEventListener('focusin', sync);
    root.addEventListener('focusout', () => queueMicrotask(sync));
    document.addEventListener('visibilitychange', sync);
    motion.addEventListener('change', sync);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        sync();
      }, { threshold: .25 }).observe(root);
    }
    choose(0);
    return choose;
  }

  const video = main.querySelector('.why-welcome-video');
  const team = video.closest('section');
  team.id = 'meet-the-team';
  team.className = 'why-section why-team services-hero-divider';
  const teamWrap = video.parentElement;
  const teamCopy = video.previousElementSibling;
  const [lead, ...notes] = teamCopy.querySelectorAll('p');
  title(teamCopy, 'Meet the team', 'know the work.');
  const teamHead = make('div', 'why-team-head');
  teamHead.append(teamCopy, lead);
  const teamBody = make('div', 'why-team-body');
  const media = make('div', 'why-team-media');
  const facts = make('div', 'why-team-facts');
  const owners = make('img');
  owners.src = '/assets/owners.webp';
  owners.alt = '';
  owners.loading = 'lazy';
  [
    ['James & Monica', 'Owner operators', owners],
    ['2001', 'Building fences since', symbol('why-fact-icon', '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4m8-4v4"/>')],
    ['Kokomo', 'Local team', symbol('why-fact-icon', pin)],
  ].forEach(([fact, detail, art]) => {
    const item = make('div');
    const label = make('span');
    label.append(make('strong', '', fact), make('small', '', detail));
    item.append(art, label);
    facts.append(item);
  });
  const quote = make('a', 'button button-blue cards-arrow why-team-quote', 'Request a Free Fence Quote');
  quote.href = '/contact/';
  const timeline = make('div', 'why-team-notes');
  const noteIcons = [
    '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15"/>',
    '<path d="M14 3H6a1 1 0 0 0-1 1v16h14V8zM14 3v5h5m-10 5h6m-6 4h4"/>',
    '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M16 15c3 0 5 2 5 5"/>',
  ];
  const noteRows = notes.map((copy, index) => {
    const row = make('div', 'why-team-note');
    row.append(symbol('why-note-icon', noteIcons[index]), copy);
    timeline.append(row);
    return row;
  });
  media.append(video, facts, quote);
  teamBody.append(media, timeline);
  teamWrap.className = 'wrap why-team-layout';
  teamWrap.replaceChildren(teamHead, teamBody);
  const selectNote = cycleHighlights(timeline, noteRows.length, 3600, index => {
    timeline.style.setProperty('--why-note-progress', index / (noteRows.length - 1));
    noteRows.forEach((row, position) => row.classList.toggle('is-current', position === index));
  });
  noteRows.forEach((row, index) => row.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') selectNote(index);
  }));
  const player = video.querySelector('iframe');
  const videoSource = new URL(player.src);
  const videoId = videoSource.pathname.split('/').pop();
  const launch = button('why-video-launch', '');
  launch.setAttribute('aria-label', 'Play Welcome to Ideal Fence');
  launch.setAttribute('aria-haspopup', 'dialog');
  const poster = make('img');
  poster.alt = '';
  poster.loading = 'lazy';
  poster.src = '/assets/why-welcome-video.jpg';
  const playBadge = make('span', 'why-video-play');
  playBadge.setAttribute('aria-hidden', 'true');
  playBadge.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" focusable="false"><path d="M9 5.5v13L19 12z"/></svg>';
  launch.append(poster, playBadge, make('span', 'why-welcome-tag', 'Welcome video'));
  const videoInfo = make('div', 'why-video-info');
  const logo = document.querySelector('.brand-image').cloneNode(false);
  logo.className = 'why-video-logo';
  logo.alt = '';
  const description = make('div');
  description.append(make('strong', '', 'Welcome to Ideal Fence'), make('small', '', 'IdealFenceLLC · YouTube'));
  const watch = make('a', '', 'Watch ↗');
  watch.href = 'https://www.youtube.com/watch?v='+videoId;
  watch.target = '_blank';
  watch.rel = 'noopener';
  videoInfo.append(logo, description, watch);
  const dialog = make('dialog', 'why-video-dialog');
  dialog.setAttribute('aria-label', player.title);
  const close = button('why-video-close', '×');
  close.setAttribute('aria-label', 'Close video');
  video.replaceChildren(launch, videoInfo, dialog);
  dialog.append(close);
  launch.addEventListener('click', () => {
    videoSource.searchParams.set('autoplay', '1');
    player.src = videoSource.href;
    dialog.append(player);
    dialog.showModal();
    close.focus();
  });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    player.remove();
    player.removeAttribute('src');
    launch.focus();
  });

  const foundationPhoto = main.querySelector('img[src="/assets/foundation.jpg"]');
  const foundation = foundationPhoto.closest('section');
  foundation.id = 'under-the-panels';
  foundation.className = 'why-section why-foundation';
  const foundationWrap = foundation.querySelector('.wrap');
  const foundationHeading = foundation.querySelector('h2').parentElement;
  title(foundationHeading, 'Under the panels', 'a finished fence.');
  const comparison = make('div', 'why-comparison');
  comparison.id = 'why-foundation-comparison';
  foundationPhoto.alt = 'Steel foundation posts before the vinyl panels went on';
  const finished = make('img');
  finished.src = '/assets/gallery_vinyl.jpg';
  finished.alt = 'Finished vinyl privacy fence';
  finished.loading = 'lazy';
  const track = make('div', 'why-comparison-handle');
  track.setAttribute('aria-hidden', 'true');
  track.append(make('span', '', '◀ ▶'));
  const range = make('input', 'why-comparison-range');
  Object.assign(range, { type: 'range', min: '3', max: '97', value: '92' });
  range.setAttribute('aria-label', 'Compare foundation posts with the finished fence');
  const caption = make('div', 'why-comparison-caption');
  const captionNumber = make('b');
  const captionLabel = make('span');
  caption.append(captionNumber, captionLabel);
  const hint = make('span', 'why-comparison-hint', 'Drag to compare');
  hint.setAttribute('aria-hidden', 'true');
  const foundationTag = make('span', 'why-compare-tag', 'Foundation');
  foundationTag.prepend(symbol('why-comparison-pin', pin));
  comparison.append(finished, foundationPhoto, foundationTag,
    make('span', 'why-compare-tag why-compare-after', 'Finished fence'), track, caption, hint, range);
  foundation.querySelector('.proof-image')?.remove();

  const foundationCards = [...foundation.querySelectorAll('.goal-card')];
  const group = foundationCards[0].parentElement;
  group.className = 'why-feature-cards why-comparison-cards';
  const foundationGrid = make('div', 'why-comparison-grid');
  foundationGrid.append(comparison, group);
  foundationWrap.append(foundationGrid);
  function compare(value, animate) {
    range.value = value;
    range.setAttribute('aria-valuetext', value+'% foundation photo visible');
    comparison.classList.toggle('is-guided', animate);
    comparison.style.setProperty('--why-split', value+'%');
  }
  range.addEventListener('input', () => {
    comparison.classList.add('has-interacted');
    compare(Number(range.value), false);
  });
  const comparisonButtons = foundationCards.map(card => {
    const heading = card.querySelector('h3');
    heading.textContent = heading.textContent.trim().replace(/\.*$/, '.');
    const control = button('why-feature-action', '');
    control.setAttribute('aria-label', heading.textContent);
    control.setAttribute('aria-controls', comparison.id);
    card.append(control);
    return control;
  });
  const selectComparison = cycleHighlights(foundationGrid, comparisonButtons.length, 3800, index => {
    comparisonButtons.forEach((control, position) => control.setAttribute('aria-pressed', String(position === index)));
    captionNumber.textContent = String(index + 1).padStart(2, '0');
    captionLabel.textContent = comparisonButtons[index].getAttribute('aria-label');
    compare([92, 8, 50][index], true);
  });
  comparisonButtons.forEach((control, index) => {
    control.addEventListener('click', () => selectComparison(index));
    control.addEventListener('focus', () => selectComparison(index));
    control.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse' && !foundationGrid.querySelector(':focus-visible')) selectComparison(index);
    });
  });

  const reasons = main.querySelector('.why-editorial');
  reasons.id = 'why-homeowners-choose-ideal';
  reasons.className = 'why-section why-reasons';
  const reasonsWrap = reasons.querySelector('.wrap');
  const reasonsHeading = reasons.querySelector('.p1-heading');
  title(reasonsHeading, 'Why Ideal', 'Ideal Fence.');
  const reasonsPhoto = reasons.querySelector('figure');
  reasonsPhoto.className = 'why-owners-photo';
  reasonsPhoto.append(make('figcaption', '', 'James & Monica · Owner operators'));
  const reasonsCopy = make('div');
  const reasonCards = reasons.querySelector('.p1-grid');
  reasonCards.className = 'why-reasons-list';
  [...reasonCards.children].forEach((card, index) => {
    const item = make('details');
    item.name = 'why-ideal-reasons';
    const summary = make('summary');
    summary.append(make('b', '', String(index + 1).padStart(2, '0')), card.querySelector('h3'));
    item.append(summary, card.querySelector('p'));
    item.open = index === 1;
    card.replaceWith(item);
  });
  reasonsCopy.append(reasonsHeading, reasonCards);
  reasonsWrap.className = 'wrap why-split';
  reasonsWrap.replaceChildren(reasonsPhoto, reasonsCopy);

  const proposal = main.querySelector('.proposal-timeline');
  proposal.id = 'the-proposal';
  proposal.className = 'why-section why-proposal';
  title(proposal.querySelector('.p1-heading'), 'The proposal', 'proposal makes clear.');
  const proposals = proposal.querySelector('.p1-flow');
  proposals.className = 'why-feature-cards';
  const proposalFeatures = [...proposals.children];
  proposalFeatures.forEach((feature, index) => {
    const symbol = make('span', 'why-proposal-symbol', ['◎', '▤', '→'][index]);
    symbol.setAttribute('aria-hidden', 'true');
    feature.prepend(symbol);
    feature.tabIndex = 0;
    const highlight = () => proposalFeatures.forEach(card => card.classList.toggle('is-current', card === feature));
    feature.addEventListener('focus', highlight);
    feature.addEventListener('pointerenter', highlight);
  });
  proposalFeatures[0].classList.add('is-current');

  const mapHeading = main.querySelector('#where-we-work h2');
  if (mapHeading) mapHeading.replaceChildren('Where ', make('span', 'why-blue', 'we work.'));
})();
