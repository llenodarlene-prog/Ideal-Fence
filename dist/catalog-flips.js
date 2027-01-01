(() => {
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
  function catalog(selector, id, label, accent, initial, rotationTime = 0) {
    const oldGrid = main?.querySelector(selector);
    if (!oldGrid) return;
    const section = oldGrid.closest('section');
    section.id = id;
    section.className = 'ko-section ko-catalog';
    const heading = section.querySelector('.p1-heading');
    heading.className = 'ko-catalog-head';
    const copy = element('div');
    copy.append(heading.querySelector('h2'));
    heading.prepend(copy);
    sectionTitle(copy, label, accent);
    const grid = element('div', 'ko-panels');
    const cityServices = rotationTime > 0 && selector === '.p1-services-grid';
    if (cityServices) section.classList.add('ko-service-catalog');
    if (rotationTime) {
      grid.classList.add('ko-panels-rotating');
      grid.style.setProperty('--panel-rotation-time', rotationTime+'ms');
    }
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const items = [...oldGrid.querySelectorAll('.full-flip-card')].map((source, index) => {
      const name = source.querySelector('h3').textContent.trim();
      const card = element('article', 'ko-panel');
      const photo = source.querySelector('img');
      const cardCity = document.body.dataset.cardCity;
      if (!cityServices && (!cardCity || cardCity === 'Kokomo' || cardCity === 'Tipton') && photo.getAttribute('src') === '/assets/services-new.jpg') photo.src = '/assets/gallery_vinyl.jpg';
      const badge = element('span', 'ko-panel-count', number(index));
      badge.setAttribute('aria-hidden', 'true');
      const select = button('ko-panel-select', name);
      if (rotationTime) select.replaceChildren(element('span', '', name));
      select.setAttribute('aria-expanded', 'false');
      const detail = element('div', 'ko-panel-detail');
      detail.id = id+'-panel-'+(index + 1);
      select.setAttribute('aria-controls', detail.id);
      const open = button('ko-panel-action', 'See how it fits');
      const description = element('div', 'ko-flip-back');
      description.id = detail.id+'-description';
      open.setAttribute('aria-expanded', 'false');
      open.setAttribute('aria-controls', description.id);
      const back = source.querySelector('.flip-back');
      const destination = back.querySelector('a');
      destination.classList.add('cards-arrow');
      const inner = element('div', 'ko-flip-inner');
      const front = element('div', 'ko-flip-front');
      const close = button('ko-turn-front', 'Turn to front');
      description.append(element('h3', '', name), back.querySelector('p'), destination, close);
      detail.append(element('h3', 'ko-flip-title', name), open);
      front.append(photo, select, detail);
      inner.append(front, description);
      if (rotationTime) {
        front.append(badge, element('span', 'ko-panel-progress'));
        description.prepend(badge.cloneNode(true));
      }
      card.append(inner);
      if (!rotationTime) card.append(badge);
      grid.append(card);

      function showBack(show, moveFocus = false) {
        card.classList.toggle('is-flipped', show);
        front.inert = show;
        description.inert = !show;
        front.setAttribute('aria-hidden', String(show));
        description.setAttribute('aria-hidden', String(!show));
        open.setAttribute('aria-expanded', String(show));
        if (moveFocus) (show ? close : open).focus({ preventScroll: true });
        if (rotationTime && moveFocus) syncRotation();
      }
      open.addEventListener('click', () => showBack(open.getAttribute('aria-expanded') === 'false', true));
      front.addEventListener('click', event => {
        if (event.target.closest('button')) return;
        if (card.classList.contains('is-active')) showBack(true, true);
        else select.click();
      });
      close.addEventListener('click', () => showBack(false, true));
      card.addEventListener('keydown', event => {
        if (event.key === 'Escape' && card.classList.contains('is-flipped')) {
          event.preventDefault();
          showBack(false, true);
        }
      });
      showBack(false);
      return { card, select, detail, open, showBack };
    });
    function selectPanel(active) {
      items.forEach(item => {
        const selected = item === active;
        item.card.classList.toggle('is-active', selected);
        item.select.setAttribute('aria-expanded', String(selected));
        item.select.hidden = selected;
        item.detail.hidden = !selected;
        if (!selected) item.showBack(false);
      });
      syncRotation();
    }
    items.forEach(item => {
      item.select.addEventListener('click', () => {
        selectPanel(item);
        item.open.focus({ preventScroll: true });
      });
    });
    let hoverTimer;
    let x;
    let y;
    grid.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse' || (event.clientX === x && event.clientY === y)) return;
      x = event.clientX;
      y = event.clientY;
      clearTimeout(hoverTimer);
      if (grid.querySelector('.is-flipped') || grid.contains(document.activeElement) && document.activeElement.matches(':focus-visible')) return;
      const item = items.find(({ card }) => card.contains(event.target));
      if (!item || item.card.classList.contains('is-active')) return;
      hoverTimer = setTimeout(() => {
        if (!grid.querySelector('.is-flipped') && item.card.contains(document.elementFromPoint(x, y))) selectPanel(item);
      }, motion.matches ? 0 : 85);
    });
    for (const event of ['pointerleave', 'pointerdown', 'focusin']) {
      grid.addEventListener(event, () => clearTimeout(hoverTimer));
    }
    let rotationTimer;
    let visible = false;
    let hovered = false;
    function syncRotation() {
      if (!rotationTime) return;
      clearTimeout(rotationTimer);
      const running = visible && !document.hidden && !motion.matches && !hovered &&
        !grid.contains(document.activeElement) && !grid.querySelector('.is-flipped');
      grid.classList.toggle('is-rotating', running);
      if (running) {
        const active = items.findIndex(({ card }) => card.classList.contains('is-active'));
        rotationTimer = setTimeout(() => selectPanel(items[(active + 1) % items.length]), rotationTime);
      }
    }
    if (rotationTime) {
      grid.addEventListener('pointerenter', event => {
        hovered = event.pointerType === 'mouse';
        syncRotation();
      });
      grid.addEventListener('pointerleave', () => {
        hovered = false;
        syncRotation();
      });
      grid.addEventListener('focusin', syncRotation);
      grid.addEventListener('focusout', () => queueMicrotask(syncRotation));
      motion.addEventListener('change', syncRotation);
      document.addEventListener('visibilitychange', syncRotation);
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(([entry]) => {
          visible = entry.intersectionRatio >= .25;
          syncRotation();
        }, { threshold: .25 }).observe(grid);
      }
    }
    selectPanel(items[initial]);
    oldGrid.replaceWith(grid);
  }

  const slug = location.pathname.match(/^\/indiana-fence-company\/([a-z-]+)-indiana-fence-company\/?$/)?.[1];
  const city = window.locationPages?.[slug]?.name;
  if (city) {
    catalog('.p1-services-grid', slug+'-services', 'Services', 'in '+city+'.', 0, 4600);
    if (document.body.dataset.cardCity) {
      catalog('.p1-options-grid', slug+'-fence-options', 'Fence options', 'for '+city+' yards.', 0, slug === 'kokomo' ? 4600 : 0);
    }
  } else if (document.body.classList.contains('why-card-theme')) {
    catalog('.p1-services-grid', 'why-services', 'Services', 'we offer.', 0);
    catalog('.p1-options-grid', 'why-fence-options', 'Fence options', 'fence that fits.', 0);
  }
})();
