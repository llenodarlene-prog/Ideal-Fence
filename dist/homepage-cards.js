(() => {
  if (document.documentElement.dataset.homepageTheme !== 'cards') return;

  const main = document.querySelector('#main');
  const hero = main.querySelector('.hero');
  const yard = main.querySelector('.home-yard-needs');
  const guide = main.querySelector('.home-guide');
  const video = main.querySelector('.home-video-chapter');
  const plan = main.querySelector('.home-plan');
  const materials = main.querySelector('.home-materials');
  const diagrams = main.querySelector('#explore-fence-details');
  const project = main.querySelector('.home-project-chapter');
  const reviews = main.querySelector('.home-proof-reviews');
  const quote = main.querySelector('.quote-banner');
  const footer = document.querySelector('.footer');
  const header = document.querySelector('#site-header');
  const brand = header.querySelector('.brand');
  const wordmark = document.createElement('span');
  wordmark.className = 'cards-brand-wordmark';
  const wordmarkPeriod = document.createElement('span');
  wordmarkPeriod.textContent = '.';
  wordmark.append('Ideal Fence', wordmarkPeriod);
  brand.append(wordmark);

  const heroVisibility = new IntersectionObserver(([entry]) => {
    header.classList.toggle('cards-header-past-hero', !entry.isIntersecting && entry.boundingClientRect.top < 0);
  }, { rootMargin: '-76px 0px 0px' });
  heroVisibility.observe(hero);

  function sectionLabel(container, label) {
    const stamp = document.createElement('span');
    stamp.className = 'cards-section-label';
    stamp.textContent = label;
    container.prepend(stamp);
  }

  function mountHeroVideo() {
    const photo = hero.querySelector('.hero-photo');
    const fallback = photo.querySelector('img');
    const poster = document.createElement('picture');
    const desktopPoster = document.createElement('source');
    desktopPoster.media = '(width > 760px)';
    desktopPoster.srcset = '/assets/ideal-fence-hero-opening.webp';
    fallback.replaceWith(poster);
    poster.append(desktopPoster, fallback);

    const background = document.createElement('video');
    const control = document.createElement('button');
    const mobile = matchMedia('(max-width: 760px)');
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const connection = navigator.connection;
    let wantsPlayback = !reducedMotion.matches;
    let desktopReady = false;

    background.className = 'cards-hero-video';
    background.muted = true;
    background.defaultMuted = true;
    background.loop = true;
    background.playsInline = true;
    background.preload = 'metadata';
    background.setAttribute('aria-hidden', 'true');
    control.className = 'cards-video-control';
    control.type = 'button';
    control.setAttribute('aria-label', 'Play background video');
    photo.append(background);

    function playVideo() {
      const version = mobile.matches ? 'mobile' : 'desktop';
      const source = `/assets/ideal-fence-hero-bg-${version}.mp4`;
      if (background.getAttribute('src') !== source) {
        background.classList.remove('is-visible');
        background.src = source;
      }
      background.play().catch(() => {
        if (wantsPlayback && background.getAttribute('src') === source && background.paused) {
          control.setAttribute('aria-label', 'Play background video');
        }
      });
    }

    function updateAutomaticPlayback() {
      const slowConnection = connection?.saveData
        || ['slow-2g', '2g', '3g'].includes(connection?.effectiveType)
        || (connection?.downlink > 0 && connection.downlink <= 1.5);
      if (wantsPlayback && (mobile.matches || (desktopReady && !slowConnection))) playVideo();
      else {
        background.pause();
        background.classList.remove('is-visible');
      }
    }

    function queueDesktopPlayback() {
      function allowDesktopPlayback() {
        desktopReady = true;
        if (!mobile.matches && background.paused) updateAutomaticPlayback();
      }
      if ('requestIdleCallback' in window) window.requestIdleCallback(allowDesktopPlayback, { timeout: 1500 });
      else window.setTimeout(allowDesktopPlayback, 0);
    }

    background.addEventListener('playing', () => {
      background.classList.add('is-visible');
      control.setAttribute('aria-label', 'Pause background video');
    });
    background.addEventListener('pause', () => control.setAttribute('aria-label', 'Play background video'));
    background.addEventListener('error', () => {
      background.classList.remove('is-visible');
      control.setAttribute('aria-label', 'Play background video');
    });
    control.addEventListener('click', () => {
      wantsPlayback = background.paused;
      if (wantsPlayback) playVideo();
      else background.pause();
    });
    mobile.addEventListener('change', updateAutomaticPlayback);
    reducedMotion.addEventListener('change', () => {
      wantsPlayback = !reducedMotion.matches;
      updateAutomaticPlayback();
    });
    if (mobile.matches) updateAutomaticPlayback();
    if (document.readyState === 'complete') queueDesktopPlayback();
    else window.addEventListener('load', queueDesktopPlayback, { once: true });
    return control;
  }

  const videoControl = mountHeroVideo();

  const heroCopy = hero.querySelector('.hero-copy');
  const heading = heroCopy.querySelector('h1');
  const headlineLines = ['Enjoy your yard', 'with a fence that', 'fits your life.'];
  if (heading.textContent === headlineLines.join(' ')) {
    const lines = headlineLines.map(text => {
      const line = document.createElement('span');
      line.className = 'cards-hero-line';
      line.textContent = text;
      return line;
    });
    heading.replaceChildren(lines[0], ' ', lines[1], ' ', lines[2]);
  }

  const rating = reviews.querySelector('.home-rating');
  const heroRating = rating.cloneNode(true);
  heroRating.classList.add('cards-hero-rating');
  const initials = document.createElement('span');
  initials.className = 'cards-rating-initials';
  initials.setAttribute('aria-hidden', 'true');
  reviews.querySelectorAll('.home-review-avatar').forEach(avatar => initials.append(avatar.cloneNode(true)));
  const ratingSummary = document.createElement('span');
  const score = rating.querySelector('strong').firstChild.textContent.trim();
  const count = rating.querySelector(':scope > span').firstChild.textContent.trim();
  ratingSummary.textContent = `${score} ★ from ${count}`;
  heroRating.replaceChildren(initials, ratingSummary);
  heroCopy.prepend(heroRating);
  const googleRatingLabel = document.createElement('small');
  googleRatingLabel.textContent = 'Google rating';
  rating.prepend(googleRatingLabel);

  const heroBottom = document.createElement('div');
  heroBottom.className = 'cards-hero-bottom';
  const introduction = document.createElement('div');
  introduction.className = 'cards-introduction';
  introduction.append(heroCopy.querySelector('.home-hero-location'), heroCopy.querySelector('p'));
  heroBottom.append(introduction);

  const shortcuts = document.createElement('div');
  shortcuts.className = 'cards-yard-shortcuts';
  const shortcutHeader = document.createElement('div');
  shortcutHeader.className = 'cards-yard-shortcuts-header';
  const shortcutHeading = document.createElement('p');
  shortcutHeading.textContent = 'What should your fence do?';
  const shortcutRating = rating.cloneNode(false);
  shortcutRating.className = 'cards-shortcut-rating';
  const shortcutScore = document.createElement('strong');
  shortcutScore.textContent = score;
  const shortcutStar = document.createElement('span');
  shortcutStar.textContent = '★';
  shortcutStar.setAttribute('aria-hidden', 'true');
  shortcutRating.append(shortcutScore, shortcutStar, count);
  shortcutHeader.append(shortcutHeading, shortcutRating);
  shortcuts.append(shortcutHeader);
  const tabs = [...yard.querySelectorAll('.choice-tab')];
  const shortcutLinks = tabs.map(tab => {
    const link = document.createElement('a');
    link.href = '#choice-panel';
    link.textContent = tab.textContent.trim();
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      tab.click();
    });
    return link;
  });
  const yardTabs = yard.querySelector('.choice-tabs');
  const yardResult = yard.querySelector('.choice-result');
  const resultCard = document.createElement('div');
  resultCard.className = 'cards-yard-result';
  const yardResultHeading = document.createElement('div');
  yardResultHeading.className = 'cards-yard-result-heading';
  yardResultHeading.setAttribute('aria-hidden', 'true');
  const yardResultIcon = document.createElement('span');
  yardResultIcon.className = 'cards-yard-result-icon';
  const yardResultLabel = document.createElement('span');
  const yardTabCount = document.createElement('span');
  yardTabCount.className = 'cards-yard-result-count';
  const yardActiveCount = document.createElement('strong');
  yardTabCount.append(yardActiveCount, ` / ${String(tabs.length).padStart(2, '0')}`);
  yardResultHeading.append(yardResultIcon, yardResultLabel, yardTabCount);
  yardResult.before(resultCard);
  resultCard.append(yardResultHeading, yardResult);

  yardTabs.setAttribute('aria-orientation', 'vertical');
  tabs.forEach((tab, index) => {
    tab.id = `cards-yard-tab-${tab.dataset.goal}`;
    tab.setAttribute('aria-controls', yardResult.id);
    const icon = tab.querySelector('img');
    const iconTile = document.createElement('span');
    iconTile.className = 'cards-yard-tab-icon';
    icon.before(iconTile);
    iconTile.append(icon);
    const number = document.createElement('span');
    number.className = 'cards-yard-tab-number';
    number.setAttribute('aria-hidden', 'true');
    number.textContent = String(index + 1).padStart(2, '0');
    tab.append(number);
  });

  function reflectYardChoice() {
    const selected = tabs.findIndex(tab => tab.getAttribute('aria-selected') === 'true');
    const selectedTab = tabs[selected];
    if (!selectedTab) return;
    shortcutLinks.forEach((link, index) => link.classList.toggle('is-current', index === selected));
    tabs.forEach((tab, index) => { tab.tabIndex = index === selected ? 0 : -1; });
    yardResult.setAttribute('aria-labelledby', selectedTab.id);
    yardResultIcon.replaceChildren(selectedTab.querySelector('img').cloneNode(true));
    yardResultLabel.textContent = shortcutLinks[selected].textContent;
    yardActiveCount.textContent = String(selected + 1).padStart(2, '0');
  }
  reflectYardChoice();
  new MutationObserver(reflectYardChoice).observe(yardTabs, {
    attributeFilter: ['aria-selected'],
    subtree: true,
  });
  yardTabs.addEventListener('keydown', event => {
    const current = tabs.indexOf(event.target);
    if (current === -1) return;
    const nextByKey = {
      ArrowUp: (current + tabs.length - 1) % tabs.length,
      ArrowDown: (current + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    if (!Object.hasOwn(nextByKey, event.key)) return;
    event.preventDefault();
    const nextTab = tabs[nextByKey[event.key]];
    nextTab.focus();
    nextTab.click();
  });
  shortcuts.append(...shortcutLinks);
  heroBottom.append(shortcuts, videoControl);
  heroCopy.append(heroBottom);

  const yardQuote = heroCopy.querySelector('.actions a[href="/contact/"]');
  yardQuote.classList.add('cards-yard-quote');
  resultCard.after(yardQuote);

  hero.after(guide, yard, video, plan, materials, diagrams, project, reviews);

  const guideLayout = guide.querySelector('.home-guide-layout');
  const guideCopy = guide.querySelector('.home-guide-copy');
  const guideMedia = guide.querySelector('.home-guide-media');
  const guideButton = guideCopy.querySelector('.text-link');
  sectionLabel(guideCopy, 'About us');
  guideLayout.prepend(guideMedia);
  const guideDetails = guideCopy.querySelector('p:not(.lead)');
  const detailSentences = guideDetails.textContent.trim().match(/[^.!?]+[.!?](?:\s|$)|[^.!?]+$/g);
  const guideStats = document.createElement('div');
  guideStats.className = 'cards-guide-stats';
  guideStats.innerHTML = `
    <div><strong><span aria-hidden="true">2001</span><span class="cards-guide-stat-label">2001</span></strong><span>Helping Kokomo homeowners since</span></div>
    <div><strong><span aria-hidden="true">85+</span><span class="cards-guide-stat-label">85+</span></strong><span>Google reviews</span></div>`;
  guideMedia.append(guideStats);
  const statsMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const statCards = [...guideStats.children];
  const statValues = [
    { from: 1980, to: 2001, suffix: '' },
    { from: 0, to: 85, suffix: '+' }
  ];
  const statObserver = new IntersectionObserver(entries => {
    entries.forEach(({ target, isIntersecting }) => {
      const index = statCards.indexOf(target);
      const output = target.querySelector('strong span');
      const { from, to, suffix } = statValues[index];
      if (!isIntersecting || statsMotion.matches) return;
      statObserver.unobserve(target);
      const start = performance.now();
      function countUp(now) {
        const progress = Math.max(0, Math.min(1, (now - start) / 1400));
        if (statsMotion.matches) {
          output.textContent = `${to}${suffix}`;
          return;
        }
        const value = Math.round(from + (to - from) * (1 - (1 - progress) ** 3));
        output.textContent = `${value}${suffix}`;
        if (progress < 1) requestAnimationFrame(countUp);
      }
      requestAnimationFrame(countUp);
    });
  }, { threshold: .6 });
  statCards.forEach(stat => statObserver.observe(stat));

  const portraitCaption = guideMedia.querySelector('figcaption');
  const [captionName, captionRole] = portraitCaption.textContent.trim().split(' · ');
  if (captionRole) {
    const logo = header.querySelector('.brand-image').cloneNode(true);
    const captionText = document.createElement('div');
    const name = document.createElement('strong');
    const role = document.createElement('span');
    name.textContent = captionName;
    role.textContent = `${captionRole} · ${header.querySelector('.brand-location').textContent.trim()}`;
    captionText.append(name, role);
    portraitCaption.replaceChildren(logo, captionText);
  }
  if (detailSentences?.length === 2) {
    guideDetails.remove();
    const tiles = [
      ['A clear plan', 'Since 2001', '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'],
      ['What your quote covers', 'Owner operators', '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c2.3 0 4 1.5 4.5 4"/>']
    ];
    tiles.forEach(([title, label, artwork], index) => {
      const tile = document.createElement('div');
      tile.className = 'cards-guide-tile';
      sectionLabel(tile, label);
      const icon = document.createElement('span');
      icon.className = 'cards-guide-icon';
      icon.setAttribute('aria-hidden', 'true');
      icon.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">${artwork}</svg>`;
      tile.prepend(icon);
      const heading = document.createElement('h3');
      heading.textContent = title;
      const text = document.createElement('p');
      text.textContent = detailSentences[index].trim();
      tile.append(heading, text);
      guideButton.before(tile);
    });
  }

  sectionLabel(yard.querySelector('.choice-head'), 'Start with your yard');
  sectionLabel(video.querySelector('.home-video-chapter-layout > div'), 'Meet the owners');
  const welcomePlayer = video.querySelector('iframe');
  if (welcomePlayer && typeof HTMLDialogElement !== 'undefined') {
    const embed = new URL(welcomePlayer.src);
    const videoId = embed.pathname.split('/').pop();
    const launch = document.createElement('button');
    launch.type = 'button';
    launch.className = 'cards-welcome-play';
    launch.setAttribute('aria-label', 'Play ' + welcomePlayer.title);
    launch.setAttribute('aria-haspopup', 'dialog');
    const poster = document.createElement('img');
    const posterBase = 'https://i.ytimg.com/vi/' + videoId + '/';
    poster.alt = '';
    poster.loading = 'lazy';
    poster.addEventListener('error', () => {
      poster.src = posterBase + 'hqdefault.jpg';
      poster.addEventListener('error', () => poster.remove(), { once: true });
    }, { once: true });
    poster.src = posterBase + 'maxresdefault.jpg';
    launch.append(poster);
    welcomePlayer.replaceWith(launch);

    const viewer = document.createElement('dialog');
    viewer.className = 'cards-welcome-viewer';
    viewer.setAttribute('aria-label', welcomePlayer.title);
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'cards-welcome-close';
    close.setAttribute('aria-label', 'Close video');
    close.textContent = '×';
    viewer.append(close);
    document.body.append(viewer);
    embed.searchParams.set('autoplay', '1');
    embed.searchParams.set('playsinline', '1');
    launch.addEventListener('click', () => {
      viewer.style.setProperty('--viewer-width', launch.offsetWidth * 1.1 + 'px');
      welcomePlayer.loading = 'eager';
      welcomePlayer.src = embed.href;
      viewer.append(welcomePlayer);
      viewer.showModal();
    });
    close.addEventListener('click', () => viewer.close());
    viewer.addEventListener('click', event => {
      if (event.target === viewer) viewer.close();
    });
    viewer.addEventListener('close', () => welcomePlayer.remove());
  }

  const planHeader = plan.querySelector('.section-header');
  plan.id = 'how-it-works';
  sectionLabel(planHeader, 'How it works');
  planHeader.append(plan.querySelector('.home-plan-action'));
  const planLayout = document.createElement('div');
  planLayout.className = 'cards-plan-layout';
  const planPhoto = plan.querySelector('.home-plan-photo');
  const planSteps = plan.querySelector('.mini-steps');
  const timelineSteps = [...planSteps.querySelectorAll('.mini-step')];
  const connector = document.createElement('span');
  connector.className = 'cards-step-connector';
  connector.setAttribute('aria-hidden', 'true');
  planSteps.prepend(connector);
  const planCaption = planPhoto.querySelector('figcaption');
  const captionMark = document.createElement('span');
  captionMark.className = 'cards-plan-caption-mark';
  captionMark.setAttribute('aria-hidden', 'true');
  captionMark.textContent = '“';
  const captionCopy = document.createElement('strong');
  captionCopy.textContent = planCaption.textContent.trim();
  const captionBrand = document.createElement('span');
  captionBrand.className = 'cards-plan-caption-brand';
  const captionLogo = header.querySelector('.brand-image').cloneNode(true);
  const brandLocation = header.querySelector('.brand-location').textContent.trim();
  captionBrand.append(captionLogo, `Ideal Fence · ${brandLocation}`);
  planCaption.replaceChildren(captionMark, captionCopy, ' ', captionBrand);
  const planBadge = document.createElement('span');
  planBadge.className = 'cards-plan-badge';
  planBadge.setAttribute('aria-hidden', 'true');
  planBadge.innerHTML = `
    <span class="cards-plan-badge-number"></span>
    <span class="cards-plan-badge-copy">
      <span class="cards-plan-badge-title"></span>
      <span class="cards-plan-badge-progress"><span></span><span></span><span></span></span>
    </span>`;
  const badgeNumber = planBadge.querySelector('.cards-plan-badge-number');
  const badgeTitle = planBadge.querySelector('.cards-plan-badge-title');
  const badgeSegments = planBadge.querySelectorAll('.cards-plan-badge-progress > span');
  const stepLabels = timelineSteps.map(step => {
    const count = step.querySelector('.step-count');
    const number = document.createElement('span');
    number.textContent = count.textContent.trim();
    count.replaceChildren(number);
    return { number: number.textContent, title: step.querySelector('h3').textContent.trim() };
  });
  planPhoto.append(planBadge);
  planLayout.append(planPhoto, planSteps);
  planHeader.after(planLayout);

  const timelineMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const stepThresholds = [.02, .5, .95];
  const lastStepNumber = timelineSteps.at(-1).querySelector('.step-count');
  let timelineFrame = 0;
  let currentPlanStep = -1;
  function updateTimeline() {
    timelineFrame = 0;
    const { top, height } = planSteps.getBoundingClientRect();
    const lastNumberBottom = lastStepNumber.getBoundingClientRect().bottom;
    const progress = timelineMotion.matches ? 1 : Math.max(0, Math.min(1, (window.innerHeight * .7 - top) / Math.max(1, height * .85)));
    connector.style.setProperty('--cards-connector-end', `${lastNumberBottom - top}px`);
    connector.style.setProperty('--cards-connector-progress', progress);
    let activeStep = 0;
    timelineSteps.forEach((step, index) => {
      const reached = progress >= stepThresholds[index];
      step.classList.toggle('cards-step-pending', !reached);
      if (reached) activeStep = index;
    });
    if (activeStep !== currentPlanStep) {
      currentPlanStep = activeStep;
      badgeNumber.textContent = stepLabels[activeStep].number;
      badgeTitle.textContent = stepLabels[activeStep].title;
      badgeSegments.forEach((segment, index) => segment.classList.toggle('is-filled', index <= activeStep));
    }
  }

  function requestTimelineUpdate() {
    if (!timelineFrame) timelineFrame = requestAnimationFrame(updateTimeline);
  }

  window.addEventListener('scroll', requestTimelineUpdate, { passive: true });
  window.addEventListener('resize', requestTimelineUpdate);
  timelineMotion.addEventListener('change', requestTimelineUpdate);
  new ResizeObserver(requestTimelineUpdate).observe(planSteps);
  requestTimelineUpdate();

  const materialCompare = heroCopy.querySelector('.actions a').cloneNode(true);
  materialCompare.className = 'text-link cards-arrow';
  materialCompare.href = '/compare-fences/';
  const materialHeader = materials.querySelector('.section-header');
  materials.id = 'fence-options';
  sectionLabel(materialHeader, 'Fence options');
  const materialIntro = document.createElement('div');
  materialIntro.className = 'cards-material-intro';
  const flipIcon = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.2L3 16M3 21v-5h5"/></svg>';
  const flipTip = document.createElement('span');
  flipTip.className = 'cards-material-tip';
  flipTip.innerHTML = flipIcon + '<span>Hover or tap a card to flip it</span>';
  materialIntro.append(materialHeader.querySelector('p'), flipTip, materialCompare);
  materialHeader.append(materialIntro);

  const materialHover = matchMedia('(hover: hover) and (pointer: fine)');
  materials.querySelectorAll('.material-card').forEach((card, index) => {
    const body = card.querySelector('.card-body');
    const heading = body.querySelector('h3');
    const image = card.querySelector('.card-image img');
    const description = body.querySelector('p');
    const link = body.querySelector('.text-link');
    const number = String(index + 1).padStart(2, '0');
    const inner = document.createElement('div');
    inner.className = 'cards-material-inner';
    const front = document.createElement('div');
    front.className = 'cards-material-front';
    front.innerHTML = `<span class="cards-material-number" aria-hidden="true">${number}</span><span class="cards-material-hint" aria-hidden="true">${flipIcon}</span>`;
    const back = document.createElement('div');
    back.className = 'cards-material-back';
    back.id = `fence-option-details-${number}`;
    back.innerHTML = `<span class="cards-material-back-tools"><span aria-hidden="true">${number}</span><button type="button" aria-label="Turn to image">${flipIcon}</button></span><strong></strong>`;
    back.querySelector('strong').textContent = heading.textContent;
    const returnButton = back.querySelector('button');
    const openButton = document.createElement('button');
    openButton.type = 'button';
    openButton.className = 'cards-material-open cards-arrow';
    openButton.textContent = 'See why it fits';
    openButton.setAttribute('aria-label', `See why it fits — ${heading.textContent}`);
    openButton.setAttribute('aria-controls', back.id);
    const backImage = image.cloneNode(false);
    backImage.alt = '';
    link.classList.add('cards-arrow');
    body.replaceChildren(heading, openButton);
    front.prepend(image);
    front.append(body);
    back.prepend(backImage);
    back.append(description, link);
    inner.append(front, back);
    card.replaceChildren(inner);

    let pinned = false;
    let hovering = false;
    function showBack(flipped, moveFocus = false) {
      const visible = flipped ? back : front;
      const hidden = flipped ? front : back;
      visible.inert = false;
      card.classList.toggle('is-flipped', flipped);
      openButton.setAttribute('aria-expanded', String(flipped));
      if (moveFocus) (flipped ? returnButton : openButton).focus({ preventScroll: true });
      hidden.inert = true;
    }
    showBack(false);
    front.addEventListener('click', () => {
      pinned = true;
      showBack(true, true);
    });
    returnButton.addEventListener('click', () => {
      pinned = false;
      showBack(false, true);
    });
    card.addEventListener('pointerenter', event => {
      hovering = materialHover.matches && event.pointerType === 'mouse';
      if (hovering && !front.contains(document.activeElement)) showBack(true);
    });
    card.addEventListener('pointerleave', () => {
      hovering = false;
      if (!pinned && !back.contains(document.activeElement)) showBack(false);
    });
    back.addEventListener('focusout', event => {
      if (!hovering && !pinned && !back.contains(event.relatedTarget)) showBack(false);
    });
  });

  const details = diagrams.querySelector('.fence-chooser-heading');
  sectionLabel(details, 'Inside the build');
  const diagramStage = diagrams.querySelector('.fence-preview-grid');
  const diagramSlides = [...diagramStage.querySelectorAll('.fence-preview-card')];
  diagramStage.className = 'cards-build-stage';
  const diagramRing = document.createElement('div');
  diagramRing.className = 'cards-build-ring';
  diagramStage.prepend(diagramRing);
  const diagramChoices = document.createElement('div');
  diagramChoices.className = 'cards-build-choices';
  diagramChoices.setAttribute('role', 'group');
  diagramChoices.setAttribute('aria-label', 'Fence materials');
  diagramStage.append(diagramChoices);

  const slideNumber = index => String(index + 1).padStart(2, '0');
  const diagramTabs = diagramSlides.map((slide, index) => {
    const name = slide.querySelector('strong').textContent;
    const image = slide.querySelector('img');
    if (slide.pathname === '/fences/wood-fence/') {
      image.src = '/assets/cedar-steel-post-cutaway.webp';
      image.alt = 'Cedar fence cutaway showing boards, rails, and steel posts above and below ground';
    }
    const label = document.createElement('span');
    label.textContent = name;
    slide.className = 'cards-build-slide';
    slide.replaceChildren(image, label);
    slide.addEventListener('click', event => {
      if (index === currentDiagram || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      selectDiagram(index);
    });
    diagramRing.append(slide);

    const button = document.createElement('button');
    button.type = 'button';
    const thumbnail = image.cloneNode(false);
    thumbnail.className = 'cards-build-thumb';
    thumbnail.alt = '';
    const number = document.createElement('span');
    number.className = 'cards-build-number';
    number.setAttribute('aria-hidden', 'true');
    number.textContent = slideNumber(index);
    const progress = document.createElement('span');
    progress.className = 'cards-build-progress';
    progress.setAttribute('aria-hidden', 'true');
    button.append(thumbnail, number, name, progress);
    button.addEventListener('click', () => selectDiagram(index));
    progress.addEventListener('animationend', () => {
      if (currentDiagram === index && !diagramMotion.matches) selectDiagram(index + 1);
    });
    diagramChoices.append(button);
    return { button, name };
  });

  const diagramBar = document.createElement('div');
  diagramBar.className = 'cards-build-bar';
  diagramBar.innerHTML = `
    <div class="cards-build-selection"><span class="cards-build-count"><strong></strong><small> / ${slideNumber(diagramSlides.length - 1)}</small></span><span class="cards-build-name"></span></div>
    <div class="cards-build-controls">
      <button type="button" class="cards-build-rotation" aria-label="Pause automatic rotation"><span aria-hidden="true">Ⅱ</span></button>
      <button type="button" aria-label="Previous material"><span aria-hidden="true">←</span></button>
      <button type="button" aria-label="Next material"><span aria-hidden="true">→</span></button>
      <a class="cards-build-link cards-arrow">See the details</a>
    </div>`;
  diagramStage.append(diagramBar);
  const diagramName = diagramBar.querySelector('.cards-build-name');
  const diagramCount = diagramBar.querySelector('.cards-build-count strong');
  const diagramLink = diagramBar.querySelector('a');
  const [rotation, previousDiagram, nextDiagram] = diagramBar.querySelectorAll('button');
  const diagramMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let currentDiagram = 0;

  function selectDiagram(index) {
    currentDiagram = (index + diagramSlides.length) % diagramSlides.length;
    diagramSlides.forEach((slide, position) => {
      const selected = position === currentDiagram;
      slide.dataset.slot = (position - currentDiagram + diagramSlides.length) % diagramSlides.length;
      slide.classList.toggle('is-active', selected);
      slide.tabIndex = selected ? 0 : -1;
      diagramTabs[position].button.setAttribute('aria-pressed', String(selected));
    });
    diagramName.textContent = diagramTabs[currentDiagram].name;
    diagramCount.textContent = slideNumber(currentDiagram);
    diagramLink.setAttribute('href', diagramSlides[currentDiagram].getAttribute('href'));
  }

  function setDiagramRotationControls() {
    rotation.hidden = diagramMotion.matches;
  }

  rotation.addEventListener('click', () => {
    const paused = diagrams.classList.toggle('cards-build-paused');
    rotation.setAttribute('aria-label', paused ? 'Resume automatic rotation' : 'Pause automatic rotation');
    rotation.firstElementChild.textContent = paused ? '▶' : 'Ⅱ';
  });
  previousDiagram.addEventListener('click', () => selectDiagram(currentDiagram - 1));
  nextDiagram.addEventListener('click', () => selectDiagram(currentDiagram + 1));
  diagramMotion.addEventListener('change', setDiagramRotationControls);
  const diagramObserver = new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio >= .35) diagrams.classList.add('cards-build-in-view');
    else if (!entry.isIntersecting) diagrams.classList.remove('cards-build-in-view');
  }, { threshold: [0, .35] });
  diagramObserver.observe(diagramRing);
  setDiagramRotationControls();
  selectDiagram(0);

  sectionLabel(project.querySelector('.home-project-copy'), 'Our work');
  project.id = 'our-work';
  const comparison = project.querySelector('.home-project-photos');
  comparison.classList.add('cards-project-comparison');
  comparison.querySelectorAll('figcaption').forEach((caption, index) => {
    const badge = document.createElement('span');
    badge.className = 'cards-comparison-badge';
    badge.textContent = index === 0 ? 'During' : 'After';
    caption.prepend(badge, ' ');
  });
  const divider = document.createElement('span');
  divider.className = 'cards-comparison-divider';
  divider.setAttribute('aria-hidden', 'true');
  const dividerIcon = document.createElement('span');
  dividerIcon.textContent = '↔';
  divider.append(dividerIcon);
  const slider = document.createElement('input');
  slider.className = 'cards-comparison-slider';
  slider.type = 'range';
  slider.max = '100';
  slider.value = '50';
  slider.setAttribute('aria-label', 'Compare the fence during and after installation');
  function updateComparison() {
    comparison.style.setProperty('--cards-comparison-split', `${slider.value}%`);
    slider.setAttribute('aria-valuetext', `${slider.value}% during installation, ${100 - slider.valueAsNumber}% finished fence`);
  }
  comparison.append(divider, slider);
  slider.addEventListener('input', updateComparison);
  updateComparison();
  const projectLink = document.createElement('a');
  projectLink.className = 'text-link cards-arrow cards-project-link';
  projectLink.href = '/resources/photo-gallery/';
  projectLink.textContent = 'Explore Our Work';
  const comparisonActions = document.createElement('div');
  comparisonActions.className = 'cards-comparison-actions';
  const comparisonHint = document.createElement('p');
  comparisonHint.id = 'cards-comparison-hint';
  comparisonHint.textContent = 'Move the handle to compare the same yard during and after installation.';
  slider.setAttribute('aria-describedby', comparisonHint.id);
  comparisonActions.append(comparisonHint, projectLink);
  comparison.after(comparisonActions);
  sectionLabel(reviews.querySelector('.home-reviews-head > div'), 'Testimonials');
  const stars = reviews.querySelector('.home-review-stars').cloneNode(true);
  stars.removeAttribute('aria-label');
  stars.setAttribute('aria-hidden', 'true');
  rating.querySelector(':scope > span').prepend(stars);
  const reviewQuotation = document.createElement('span');
  reviewQuotation.className = 'cards-review-quotation';
  reviewQuotation.setAttribute('aria-hidden', 'true');
  const reviewGrid = reviews.querySelector('.home-reviews-grid');
  const reviewCards = [...reviewGrid.querySelectorAll('.home-review-card')];
  reviewCards.forEach(card => {
    const cardStars = card.querySelector('.home-review-stars');
    card.querySelector('.home-review-person').before(cardStars, card.querySelector('blockquote'));
    cardStars.append(reviewQuotation.cloneNode(true));
  });
  const ratingLink = document.createElement('span');
  ratingLink.className = 'cards-rating-link cards-arrow';
  ratingLink.textContent = 'See all reviews on Google';
  rating.append(ratingLink);
  const reviewCarousel = document.createElement('div');
  reviewCarousel.className = 'cards-reviews-carousel';
  reviewCarousel.setAttribute('role', 'region');
  reviewCarousel.setAttribute('aria-roledescription', 'carousel');
  reviewCarousel.setAttribute('aria-label', 'Customer reviews');
  reviewCarousel.innerHTML = `
    <div class="cards-reviews-viewport"><div class="cards-reviews-track"></div></div>
    <div class="cards-review-controls">
      <div class="cards-review-dots" role="group" aria-label="Choose review"></div>
      <span class="cards-review-count"></span>
      <button type="button" class="cards-review-rotation" aria-label="Pause automatic review rotation">Ⅱ</button>
      <button type="button" aria-label="Previous review">←</button>
      <button type="button" class="cards-review-next" aria-label="Next review">→</button>
    </div>`;
  const reviewTrack = reviewCarousel.querySelector('.cards-reviews-track');
  const reviewDots = reviewCarousel.querySelector('.cards-review-dots');
  const reviewCount = reviewCarousel.querySelector('.cards-review-count');
  const [reviewRotation, previousReview, nextReview] = reviewCarousel.querySelectorAll('.cards-review-controls > button');
  const singleReview = matchMedia('(max-width: 760px)');
  const reviewMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const reviewTotal = reviewCards.length;
  const reviewSlides = [...reviewCards, ...reviewCards.map(card => card.cloneNode(true))];
  let reviewIndex = 0;
  const currentReview = () => reviewIndex % reviewTotal;

  const reviewSelectors = reviewCards.map((card, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', `Show review by ${card.querySelector('h3').textContent}`);
    const progress = document.createElement('span');
    progress.setAttribute('aria-hidden', 'true');
    progress.addEventListener('animationend', () => {
      if (currentReview() === index && !reviewMotion.matches) showReview(reviewIndex + 1);
    });
    button.append(progress);
    button.addEventListener('click', () => showReview(index));
    reviewDots.append(button);
    return button;
  });

  function paintReviews(animate) {
    const step = reviewCards[0].getBoundingClientRect().width + parseFloat(getComputedStyle(reviewTrack).columnGap);
    reviewTrack.classList.toggle('no-transition', !animate);
    reviewTrack.style.transform = `translateX(${-reviewIndex * step}px)`;
    const visibleCount = singleReview.matches ? 1 : 2;
    const focused = document.activeElement;
    const realIndex = currentReview();
    reviewSlides.forEach((card, position) => {
      const visible = position >= reviewIndex && position < reviewIndex + visibleCount;
      card.classList.toggle('is-current', position === reviewIndex);
      card.inert = !visible;
      card.setAttribute('aria-hidden', String(!visible));
    });
    if (reviewTrack.contains(focused) && focused.closest('[inert]')) {
      const position = reviewSlides.indexOf(focused.closest('.home-review-card'));
      const visibleMatch = reviewSlides.find((card, index) => index % reviewTotal === position % reviewTotal && !card.inert);
      (visibleMatch?.querySelector('a') || reviewSelectors[realIndex]).focus({ preventScroll: true });
    }
    reviewSelectors.forEach((button, position) => {
      button.setAttribute('aria-pressed', String(position === realIndex));
      button.classList.toggle('is-past', position < realIndex);
    });
    reviewCount.textContent = `${slideNumber(realIndex)} / ${slideNumber(reviewTotal - 1)}`;
  }

  function showReview(index) {
    const animate = !reviewMotion.matches;
    if (animate && (index < 0 || (reviewIndex >= reviewTotal && index !== reviewTotal - 1))) {
      reviewIndex = index < 0 ? reviewTotal : currentReview();
      paintReviews(false);
      void reviewTrack.offsetWidth;
    }
    reviewIndex = animate && index === reviewTotal ? reviewTotal : (index + reviewTotal) % reviewTotal;
    paintReviews(animate);
  }

  reviewTrack.addEventListener('transitionend', event => {
    if (event.target !== reviewTrack || event.propertyName !== 'transform' || reviewIndex < reviewTotal) return;
    reviewIndex = currentReview();
    paintReviews(false);
  });

  reviewRotation.addEventListener('click', () => {
    const paused = reviewCarousel.classList.toggle('is-paused');
    reviewRotation.textContent = paused ? '▶' : 'Ⅱ';
    reviewRotation.setAttribute('aria-label', paused ? 'Resume automatic review rotation' : 'Pause automatic review rotation');
  });
  previousReview.addEventListener('click', () => showReview(reviewIndex - 1));
  nextReview.addEventListener('click', () => showReview(reviewIndex + 1));
  const updateReviewMotion = () => {
    reviewRotation.hidden = reviewMotion.matches;
    reviewIndex = currentReview();
    paintReviews(false);
  };
  reviewMotion.addEventListener('change', updateReviewMotion);
  let reviewTouchStart;
  reviewTrack.addEventListener('touchstart', event => {
    reviewTouchStart = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  reviewTrack.addEventListener('touchend', event => {
    if (!reviewTouchStart) return;
    const dx = event.changedTouches[0].clientX - reviewTouchStart.clientX;
    const dy = event.changedTouches[0].clientY - reviewTouchStart.clientY;
    reviewTouchStart = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) showReview(reviewIndex + (dx < 0 ? 1 : -1));
  }, { passive: true });
  reviewTrack.addEventListener('touchcancel', () => { reviewTouchStart = null; });
  reviewTrack.append(...reviewSlides);
  reviewGrid.replaceChildren(rating, reviewCarousel);
  new ResizeObserver(updateReviewMotion).observe(reviewCarousel.querySelector('.cards-reviews-viewport'));
  new IntersectionObserver(([entry]) => {
    reviewCarousel.classList.toggle('is-in-view', entry.isIntersecting);
  }).observe(reviewCarousel);
  updateReviewMotion();

  const footerBrand = footer.querySelector('.footer-logo').parentElement;
  footerBrand.classList.add('cards-footer-brand');
  const footerVisit = footer.querySelector('.footer-grid > div:last-child');
  const phone = footerBrand.querySelector('a[href^="tel:"]');
  const quoteButton = quote.querySelector('a[href="/contact/"]');
  const makeCallButton = () => {
    const button = phone.cloneNode(true);
    const phoneNumber = phone.textContent.trim();
    const icon = document.createElement('span');
    icon.className = 'cards-call-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>';
    button.className = 'text-link cards-call-button';
    button.setAttribute('aria-label', `Call ${phoneNumber}`);
    button.replaceChildren(icon, ' ', phoneNumber);
    return button;
  };

  const faq = main.querySelector('.section-faq-home');
  faq.id = 'faq';
  const faqIntro = faq.querySelector('.faq-layout > div:first-child');
  sectionLabel(faqIntro, 'FAQ');
  const faqContact = makeCallButton();
  faqContact.className = 'cards-faq-contact';
  const faqContactCopy = document.createElement('span');
  faqContactCopy.innerHTML = '<small>Visit or contact</small><strong></strong>';
  faqContactCopy.querySelector('strong').textContent = phone.textContent.trim();
  faqContact.replaceChildren(faqContact.querySelector('.cards-call-icon'), faqContactCopy);
  faqIntro.append(faqContact);
  faq.querySelectorAll('details').forEach((item, index) => {
    const summary = item.querySelector('summary');
    const number = document.createElement('span');
    number.className = 'cards-faq-number';
    number.setAttribute('aria-hidden', 'true');
    number.textContent = slideNumber(index);
    const question = document.createElement('span');
    question.append(...summary.childNodes);
    summary.append(number, question);
    item.open = index === 0;
  });

  const closingSection = quote.closest('section');
  closingSection.id ||= 'quote';
  closingSection.classList.add('cards-closing');
  const closingHeading = quote.querySelector('h2');
  const closingLines = closingHeading.textContent.trim().match(/^(.+\blife) (you want outside\.)$/);
  if (closingLines) {
    const secondLine = document.createElement('span');
    secondLine.className = 'cards-closing-heading-line';
    secondLine.textContent = closingLines[2];
    closingHeading.replaceChildren(closingLines[1], ' ', secondLine);
  }
  const closingBadge = heroRating.cloneNode(false);
  closingBadge.className = 'cards-closing-rating';
  const closingScore = document.createElement('strong');
  closingScore.textContent = `${score} ★`;
  closingBadge.append(closingScore, ` from ${count}`);
  closingHeading.before(closingBadge);
  const closingActions = document.createElement('div');
  closingActions.className = 'cards-lower-actions';
  quoteButton.before(closingActions);
  closingActions.append(quoteButton, makeCallButton());

  const closingFacts = document.createElement('ul');
  closingFacts.className = 'cards-closing-facts';
  ['Since 2001', 'Owner operators', brandLocation].forEach(fact => {
    const item = document.createElement('li');
    item.textContent = fact;
    closingFacts.append(item);
  });
  closingActions.after(closingFacts);

  footerBrand.append(footerVisit.querySelector('p'));
  footerVisit.querySelector('a[href^="mailto:"]').closest('p').before(phone);
  footerVisit.querySelector('.footer-button')?.remove();
  const footerLogo = footerBrand.querySelector('.footer-logo');
  const footerName = document.createElement('span');
  footerName.className = 'cards-footer-name';
  footerName.append(...footerLogo.childNodes);
  footerLogo.append(brand.querySelector('.brand-image').cloneNode(true), footerName);
  document.querySelectorAll('#site-header .nav-cta, .hero .actions a, .cards-yard-quote, .home-guide-copy .text-link, .home-plan-action .button, .cards-closing .button').forEach(link => link.classList.add('cards-arrow'));
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  if (window.self === window.top) {
    function markRevealItem(item, stage) {
      item.classList.add('cards-reveal-item');
      item.style.setProperty('--cards-reveal-delay', `${Math.min(stage, 6) * 90}ms`);
    }

    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        sectionObserver.unobserve(target);
        if (!target.matches(':focus-within')) target.classList.add('cards-reveal-in');
        if (target === hero) {
          if (!header.matches(':focus-within')) header.classList.add('cards-reveal-in');
        }
      });
    }, { rootMargin: '0px 0px -80px 0px' });

    document.addEventListener('focusin', event => {
      // Show focused content immediately.
      event.target.closest('.cards-reveal-in')?.classList.remove('cards-reveal-in');
    });

    markRevealItem(brand, 0);
    header.querySelectorAll('.menu-toggle, .nav > :not(.nav-cta)').forEach(item => markRevealItem(item, 1));
    markRevealItem(header.querySelector('.nav-cta'), 2);
    [heroRating, heading, heroCopy.querySelector('.actions'), heroBottom].forEach((item, index) => {
      markRevealItem(item, index + 3);
    });
    sectionObserver.observe(hero);

    const sections = [...main.querySelectorAll(':scope > section:not(.hero)'), footer];
    sections.forEach(section => {
      let group = section;
      while (group.children.length === 1 && group.firstElementChild.children.length) {
        group = group.firstElementChild;
      }
      Array.from(group.children).forEach((item, stage) => {
        if (section === materials && item.matches('.material-grid')) {
          Array.from(item.children).forEach((card, index) => markRevealItem(card, stage + index));
        } else markRevealItem(item, stage);
      });
      sectionObserver.observe(section);
    });
  }

  const backToTop = document.createElement('button');
  backToTop.id = 'if-top';
  backToTop.type = 'button';
  backToTop.inert = true;
  backToTop.setAttribute('aria-label', 'Back to top');
  // Fence artwork from the supplied mockup.
  backToTop.innerHTML = `
    <span class="if-top-card">
    <svg viewBox="0 0 68 68" width="46" height="46" aria-hidden="true" style="display: block; overflow: visible">
    <defs><clipPath id="ifTopClip"><path d="M11 36 L16 30 L21 36 V60 H11 Z"/><path d="M23 30 L28 24 L33 30 V60 H23 Z"/><path d="M35 30 L40 24 L45 30 V60 H35 Z"/><path d="M47 36 L52 30 L57 36 V60 H47 Z"/></clipPath></defs>
    <path class="if-top-chev" d="M27 14 L34 7 L41 14" fill="none" stroke="#1D4ED8" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="6" y="38" width="56" height="4" rx="1" fill="#111827"/><rect x="6" y="51" width="56" height="4" rx="1" fill="#111827"/>
    <g fill="#FFFFFF" stroke="#111827" stroke-width="2.2" stroke-linejoin="round"><path class="if-pk if-pk0" d="M11 36 L16 30 L21 36 V60 H11 Z"/><path class="if-pk if-pk1" d="M23 30 L28 24 L33 30 V60 H23 Z"/><path class="if-pk if-pk2" d="M35 30 L40 24 L45 30 V60 H35 Z"/><path class="if-pk if-pk3" d="M47 36 L52 30 L57 36 V60 H47 Z"/></g>
    <g clip-path="url(#ifTopClip)"><rect id="if-top-fill" x="0" y="20" width="68" height="40" fill="#1D4ED8" style="transform-box: fill-box; transform-origin: 50% 100%; transform: scaleY(0)"/></g>
    <g fill="none" stroke="#111827" stroke-width="2.2" stroke-linejoin="round"><path class="if-pk if-pko if-pk0" d="M11 36 L16 30 L21 36 V60 H11 Z"/><path class="if-pk if-pko if-pk1" d="M23 30 L28 24 L33 30 V60 H23 Z"/><path class="if-pk if-pko if-pk2" d="M35 30 L40 24 L45 30 V60 H35 Z"/><path class="if-pk if-pko if-pk3" d="M47 36 L52 30 L57 36 V60 H47 Z"/></g>
    <rect x="4" y="60" width="60" height="2.5" rx="1.25" fill="#111827"/>
    </svg>
    </span>
    <span class="if-top-label">Back to top</span>`;
  footer.after(backToTop);

  const progressFill = backToTop.querySelector('#if-top-fill');
  let topFrame = 0;
  function updateBackToTop() {
    topFrame = 0;
    const position = Math.max(0, window.scrollY);
    const scrollRange = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const isVisible = position > 600;
    backToTop.classList.toggle('show', isVisible);
    backToTop.inert = !isVisible;
    progressFill.style.transform = `scaleY(${Math.min(1, position / scrollRange)})`;
  }
  function scheduleBackToTop() {
    if (!topFrame) topFrame = requestAnimationFrame(updateBackToTop);
  }
  backToTop.addEventListener('click', () => {
    brand.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
  });
  window.addEventListener('scroll', scheduleBackToTop, { passive: true });
  window.addEventListener('resize', scheduleBackToTop);
  new ResizeObserver(scheduleBackToTop).observe(document.body);
  updateBackToTop();
})();
