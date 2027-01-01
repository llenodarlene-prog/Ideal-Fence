(() => {
  if (!document.body.classList.contains('area-card-theme')) return;

  const main = document.querySelector('#main');
  const sections = document.querySelector('#service-area-sections').content.cloneNode(true);
  const previousMap = main.querySelector('.area-intro-map .local-map');
  const previousGuides = main.querySelector('.city-grid');
  const previousPlan = main.querySelector('.area-context');
  const previousReview = main.querySelector('.area-examples');

  function copyLink(destination, original) {
    for (const name of ['href', 'target', 'rel']) {
      if (original.hasAttribute(name)) destination.setAttribute(name, original.getAttribute(name));
    }
  }

  copyLink(sections.querySelector('.sa-btn'), previousMap.querySelector('a'));
  const cityLinks = [...previousGuides.querySelectorAll('a')];
  sections.querySelectorAll('.sa-tc').forEach((link, index) => copyLink(link, cityLinks[index]));
  const planLinks = previousPlan.querySelectorAll('.area-route-grid a');
  sections.querySelectorAll('.sa-pc a').forEach((link, index) => copyLink(link, planLinks[index]));
  sections.querySelector('.sa-pc a').href = '/services/';
  const townLinks = previousReview.querySelectorAll('.area-source-links a');
  sections.querySelectorAll('.tw-t').forEach((link, index) => copyLink(link, townLinks[index]));

  const mapSection = sections.querySelector('#service-area-map');
  const guides = sections.querySelector('#city-guides');
  const plan = sections.querySelector('#plan-the-yard');
  const review = sections.querySelector('#local-review');
  previousMap.closest('section').replaceWith(mapSection);
  previousGuides.closest('section').replaceWith(guides);
  previousPlan.replaceWith(plan);
  previousReview.replaceWith(review);

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  function cycle(root, items, interval, render, onVisible = () => {}) {
    let current = 0;
    let timer;
    let visible = false;
    let hovered = false;
    let focused = false;
    let selected = false;

    function activate(index) {
      current = index;
      items.forEach((item, position) => item.classList.toggle('is-on', position === index));
      render(index);
    }

    function update() {
      clearInterval(timer);
      const paused = hovered || focused || selected || reducedMotion.matches;
      root.classList.toggle('is-hov', paused);
      if (visible && !paused && !document.hidden) {
        timer = setInterval(() => activate((current + 1) % items.length), interval);
      }
    }

    root.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'mouse') return;
      hovered = true;
      update();
    });
    root.addEventListener('pointerleave', () => {
      hovered = false;
      update();
    });
    root.addEventListener('focusin', () => {
      focused = true;
      update();
    });
    root.addEventListener('focusout', event => {
      focused = root.contains(event.relatedTarget);
      update();
    });
    reducedMotion.addEventListener('change', update);
    document.addEventListener('visibilitychange', update);

    activate(0);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible) onVisible();
        else selected = false;
        update();
      }, { threshold: 0.15 }).observe(root);
    } else {
      onVisible();
    }

    return (index, keepSelection = false) => {
      selected ||= keepSelection;
      activate(index);
      update();
    };
  }

  const map = mapSection.querySelector('.sa-map');
  const towns = [...map.querySelectorAll('.sa-t')];
  const routes = [...map.querySelectorAll('.sa-ln')];
  const townName = map.querySelector('.sa-nt');
  const selectTown = cycle(map, towns, 2200, index => {
    routes.forEach((route, position) => route.classList.toggle('is-on', position === index));
    townName.textContent = towns[index].querySelector('text').textContent.replace(/, IN$/, '');
    towns.forEach((town, position) => town.setAttribute('aria-pressed', position === index));
  }, () => map.classList.add('is-go'));

  towns.forEach((town, index) => {
    town.setAttribute('tabindex', '0');
    town.setAttribute('role', 'button');
    town.setAttribute('aria-label', town.querySelector('text').textContent);
    town.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') selectTown(index);
    });
    town.addEventListener('focus', () => selectTown(index));
    town.addEventListener('click', () => selectTown(index, true));
    town.addEventListener('keydown', event => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      selectTown(index, true);
    });
  });

  const planGrid = plan.querySelector('.sa-plan');
  const planCards = [...planGrid.querySelectorAll('.sa-pc')];
  const selectPlan = cycle(planGrid, planCards, 3600, () => {});
  planCards.forEach((card, index) => {
    card.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') selectPlan(index);
    });
    card.addEventListener('focusin', () => selectPlan(index));
  });

  const reviewPanel = review.querySelector('.tw-wrap');
  const reviewCards = [...reviewPanel.querySelectorAll('.tw-c')];
  const phrases = [...reviewPanel.querySelectorAll('.tw-lead mark')];
  const selectReview = cycle(reviewPanel, reviewCards, 4200, index => {
    phrases.forEach((phrase, position) => phrase.classList.toggle('is-on', position === index));
  });
  reviewCards.forEach((card, index) => {
    card.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') selectReview(index);
    });
    card.addEventListener('focusin', () => selectReview(index));
    card.addEventListener('click', () => selectReview(index, true));
  });
  phrases.forEach((phrase, index) => {
    phrase.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') selectReview(index);
    });
  });

  const heading = (container, label, ending) => {
    container.querySelector(':scope > .eyebrow')?.remove();
    const stamp = document.createElement('span');
    stamp.className = 'cards-section-label';
    stamp.textContent = label;
    container.prepend(stamp);
    const title = container.querySelector('h2');
    const text = title.textContent.trim();
    if (!text.toLowerCase().endsWith(ending)) return;
    const accent = document.createElement('span');
    accent.className = 'services-gold';
    accent.textContent = ending;
    title.replaceChildren(text.slice(0, -ending.length), accent);
  };
  const scope = main.querySelector('.area-steps');
  scope.id = 'local-process';
  heading(scope.querySelector('.wrap'), 'How it works', 'a clear scope.');
  scope.querySelectorAll('.area-steps-grid article').forEach((step, index) => {
    const label = document.createElement('span');
    label.className = 'area-step-label';
    label.textContent = `Step 0${index + 1}`;
    step.querySelector('.area-step-heading strong').before(label);
  });
})();
