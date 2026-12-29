(() => {
  const section = document.querySelector('#main .service-process');
  const heading = section?.querySelector('.process-intro');
  const steps = section?.querySelector('.process-line');
  if (!heading || !steps || !steps.children.length) return;

  const icons = [
    'M4 7h4l2-3h4l2 3h4v13H4zM15 13a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
    'M3 17 17 3l4 4L7 21H3zM12 8l2 2m-5 1 2 2m-5 1 2 2',
    'M8 5H5v16h14V5h-3M8 3h8v4H8zm1 11 2 2 4-4',
    'M4 20l7-7m0 0 3-4 6-4-2 5-4 4-3-1z',
    'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zM8 12l3 3 5-6',
  ];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const supportsPlayback = 'IntersectionObserver' in window;
  const cards = [...steps.children];
  let activeIndex = -1;

  section.classList.add('service-process-timeline');
  section.id ||= 'how-it-works';
  steps.classList.add('process-timeline-steps');
  steps.style.setProperty('--process-count', cards.length);

  if (!heading.querySelector('.cards-section-label')) {
    const label = document.createElement('span');
    label.className = 'service-process-label';
    label.textContent = 'How it works';
    heading.querySelector('.service-eyebrow')?.remove();
    heading.prepend(label);
  }
  const playback = document.createElement('button');
  playback.type = 'button';
  playback.className = 'process-timeline-playback';
  playback.setAttribute('aria-label', 'Pause the process timeline');
  playback.setAttribute('aria-pressed', 'false');
  playback.innerHTML = '<svg class="process-pause-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg><svg class="process-play-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5l12 7-12 7z"/></svg>';
  steps.after(playback);

  const buttons = cards.map((step, index) => {
    step.classList.add('process-timeline-step');
    const oldNumber = step.querySelector(':scope > span');
    const number = oldNumber?.textContent.trim() || String(index + 1).padStart(2, '0');
    const title = step.querySelector('h3');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'process-timeline-node';
    button.textContent = number;
    button.setAttribute('aria-label', `Step ${number}, ${title.textContent}`);
    oldNumber?.remove();

    const content = document.createElement('div');
    content.className = 'process-timeline-card';
    content.append(...step.childNodes);
    const icon = document.createElement('span');
    icon.className = 'process-timeline-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[index] ?? icons.at(-1)}"/></svg>`;
    const progress = document.createElement('span');
    progress.className = 'process-timeline-progress';
    progress.setAttribute('aria-hidden', 'true');
    content.prepend(icon);
    content.append(progress);
    step.append(button, content);

    step.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') selectStep(index); });
    button.addEventListener('focus', () => selectStep(index));
    button.addEventListener('click', () => selectStep(index));
    progress.addEventListener('animationend', event => {
      if (event.animationName === 'process-timeline-progress' && index === activeIndex) {
        selectStep((index + 1) % cards.length);
      }
    });
    return button;
  });

  function selectStep(index) {
    if (activeIndex === index) return;
    activeIndex = index;
    for (const [position, card] of cards.entries()) {
      card.classList.toggle('is-current', position === index);
      card.classList.toggle('is-complete', position < index);
      buttons[position].setAttribute('aria-pressed', String(position === index));
    }
    steps.style.setProperty('--process-progress', index / Math.max(1, cards.length - 1));
  }

  playback.addEventListener('click', () => {
    const paused = steps.classList.toggle('is-paused');
    playback.setAttribute('aria-pressed', String(paused));
    playback.setAttribute('aria-label', paused ? 'Play the process timeline' : 'Pause the process timeline');
  });
  const updatePlayback = () => { playback.hidden = motion.matches || !supportsPlayback; };
  motion.addEventListener('change', updatePlayback);
  document.addEventListener('visibilitychange', () => steps.classList.toggle('is-document-hidden', document.hidden));
  selectStep(0);
  updatePlayback();
  if (supportsPlayback) {
    const observer = new IntersectionObserver(([entry]) => {
      steps.classList.toggle('is-in-view', entry.isIntersecting);
    }, { rootMargin: '0px 0px -48px' });
    observer.observe(steps);
  }
})();
