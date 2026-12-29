(() => {
  const main = document.querySelector('#main');
  const template = document.querySelector('#compare-sections-template');
  const previous = ['.decision-grid', '.comparison', '.feature-list'].map(selector =>
    main.querySelector(selector)?.closest('section')
  );
  if (!template || previous.some(section => !section)) return;

  const sections = [...template.content.cloneNode(true).children];
  previous.forEach((section, index) => section.replaceWith(sections[index]));

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = false;
  const playback = document.createElement('button');
  playback.type = 'button';
  playback.className = 'cf-playback';
  playback.innerHTML = '<span aria-hidden="true">Ⅱ</span>';
  playback.setAttribute('aria-label', 'Pause comparison animations');
  playback.setAttribute('aria-controls', sections.map(section => section.id).join(' '));
  sections[0].prepend(playback);

  function cycle(root, count, delay, render) {
    let selected = 0;
    let timer;
    let visible = !('IntersectionObserver' in window);
    let hovered = false;

    function sync() {
      const interacting = hovered || root.contains(document.activeElement);
      root.classList.toggle('is-interacting', interacting || paused || motion.matches || !visible);
      root.classList.toggle('is-offscreen', !visible);
      clearTimeout(timer);
      if (interacting || paused || motion.matches || !visible || document.hidden) return;
      timer = setTimeout(() => {
        select((selected + 1) % count);
      }, delay);
    }

    function select(index) {
      if (selected !== index) {
        selected = index;
        render(index);
      }
      sync();
    }

    root.addEventListener('pointerenter', event => {
      hovered = event.pointerType === 'mouse';
      sync();
    });
    root.addEventListener('pointerleave', () => {
      hovered = false;
      sync();
    });
    root.addEventListener('focusin', sync);
    root.addEventListener('focusout', () => queueMicrotask(sync));
    motion.addEventListener('change', sync);
    playback.addEventListener('click', sync);
    document.addEventListener('visibilitychange', sync);
    if ('IntersectionObserver' in window) {
      // Observe the start of the content even when the mobile layout is taller than the screen.
      const entryPoint = root.querySelector('.cf-y, .cf-h, .cf-shot') || root;
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        sync();
      }).observe(entryPoint);
    }
    render(selected);
    sync();
    return select;
  }

  playback.addEventListener('click', () => {
    paused = !paused;
    playback.firstElementChild.textContent = paused ? '▶' : 'Ⅱ';
    playback.setAttribute('aria-label', paused ? 'Play comparison animations' : 'Pause comparison animations');
    sections.forEach(section => section.classList.toggle('cf-paused', paused));
  });
  function updatePlaybackVisibility() {
    playback.hidden = motion.matches;
  }
  motion.addEventListener('change', updatePlaybackVisibility);
  updatePlaybackVisibility();

  function bindSelection(control, index, select) {
    control.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') select(index);
    });
    control.addEventListener('focus', () => select(index));
    control.addEventListener('click', () => select(index));
  }

  const yard = main.querySelector('.cf-yard');
  const cards = [...yard.querySelectorAll('.cf-y')];
  const selectCard = cycle(yard, cards.length, 3200, index => {
    cards.forEach((card, current) => card.classList.toggle('is-on', current === index));
  });
  cards.forEach((card, index) => bindSelection(card, index, selectCard));

  const table = main.querySelector('.cf-scroll');
  const materials = [...table.querySelectorAll('.cf-material')];
  const cells = [...table.querySelectorAll('[data-c]')];
  const selectMaterial = cycle(table, materials.length, 3000, index => {
    cells.forEach(cell => cell.classList.toggle('is-on', Number(cell.dataset.c) === index));
    materials.forEach((button, current) => button.setAttribute('aria-pressed', String(current === index)));
  });
  materials.forEach((button, index) => bindSelection(button, index, selectMaterial));
  cells.forEach(cell => cell.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') selectMaterial(Number(cell.dataset.c));
  }));

  const plan = main.querySelector('.cf-plan');
  const steps = [...plan.querySelectorAll('.cf-it')];
  const preview = plan.querySelector('.cf-shot');
  const stepNumber = preview.querySelector('.cf-tn');
  const stepTitle = preview.querySelector('.cf-tt');
  const writtenProposal = preview.querySelector('.cf-doc');
  const selectStep = cycle(plan, steps.length, 3600, index => {
    steps.forEach((step, current) => {
      step.classList.toggle('is-on', current === index);
      step.setAttribute('aria-pressed', String(current === index));
    });
    preview.dataset.k = index;
    stepNumber.textContent = index + 1;
    stepTitle.textContent = steps[index].querySelector('strong').textContent;
    writtenProposal.setAttribute('aria-hidden', String(index !== 2));
  });
  steps.forEach((step, index) => bindSelection(step, index, selectStep));
})();
