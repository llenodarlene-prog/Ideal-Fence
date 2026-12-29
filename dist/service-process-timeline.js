(() => {
  const section = document.querySelector('#main .service-how-section');
  const heading = section?.querySelector('.p1-heading');
  const steps = section?.querySelector('.p1-steps');
  const quoteLink = document.querySelector('#main > .p1-cta a[href="/contact/"]');
  if (!heading || !steps || !quoteLink) return;
  const cards = [...steps.querySelectorAll('li')];
  const loop = document.currentScript.hasAttribute('data-loop');

  section.classList.add('service-process-timeline');
  section.id ||= 'how-it-works';
  const label = document.createElement('span');
  label.className = 'service-process-label';
  label.textContent = 'How it works';
  heading.prepend(label);

  const quoteButton = quoteLink.cloneNode(true);
  quoteButton.className = 'button button-blue';
  heading.append(quoteButton);

  const timeline = document.createElement('div');
  timeline.className = 'service-process-timeline-graphic';
  timeline.setAttribute('aria-hidden', 'true');
  const track = document.createElement('span');
  track.className = 'service-process-timeline-graphic-track';
  const nodes = cards.map(() => {
    const node = document.createElement('span');
    node.className = 'service-process-timeline-graphic-node';
    timeline.append(node);
    return node;
  });
  timeline.append(track);
  steps.before(timeline);

  if (loop) {
    section.classList.add('service-process-cycling');
    let currentStep = 0;
    let timer;
    let isInView = false;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');

    function showStep(index) {
      currentStep = index;
      cards.forEach((card, position) => {
        card.classList.toggle('is-current', position === index);
        card.classList.toggle('is-reached', position <= index);
      });
      nodes.forEach((node, position) => {
        node.classList.toggle('is-current', position === index);
        node.classList.toggle('is-reached', position <= index);
      });
      timeline.style.setProperty('--service-process-progress', index / Math.max(1, cards.length - 1));
    }

    function scheduleNext() {
      clearTimeout(timer);
      if (!isInView || motion.matches || document.hidden) return;
      timer = setTimeout(() => {
        showStep((currentStep + 1) % cards.length);
        scheduleNext();
      }, 2000);
    }

    showStep(0);
    if (window.self !== window.top || !('IntersectionObserver' in window)) return;
    motion.addEventListener('change', scheduleNext);
    document.addEventListener('visibilitychange', scheduleNext);
    const visibility = new IntersectionObserver(([entry]) => {
      isInView = entry.isIntersecting;
      scheduleNext();
    }, { rootMargin: '0px 0px -48px' });
    visibility.observe(steps);
    return;
  }

  if (window.self !== window.top || !('IntersectionObserver' in window)) return;
  timeline.classList.add('is-waiting');
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    timeline.classList.replace('is-waiting', 'is-playing');
    observer.disconnect();
  }, { threshold: .5 });
  observer.observe(timeline);
})();
