(() => {
  const main = document.querySelector('#main');
  const vinyl = document.body.classList.contains('vinyl-card-theme');
  const wood = document.body.classList.contains('wood-card-theme');
  const aluminum = document.body.classList.contains('aluminum-card-theme');
  const chainLink = document.body.classList.contains('chain-link-card-theme');
  const privacy = !vinyl && !wood && !aluminum && !chainLink;
  const material = location.pathname.split('/').filter(Boolean).at(-1).replace(/-fence$/, '');
  const accents = {
    'chain-link': { story: 'a practical boundary.', use: 'you can use.', styles: 'a chain-link plan.', process: 'around your routes.', compare: 'solves the job?' },
    aluminum: { story: 'define the space.', use: 'keep the view.', styles: 'the open boundary.', process: 'boundary that works.', compare: 'before the material.' },
    wood: { story: 'useful every day.', use: 'for your property.', styles: 'board patterns.', process: 'installed wood fence.', compare: 'answers your need?' },
    vinyl: { story: 'behind the fence.', use: 'use the yard.', styles: 'for your yard.', process: 'line and gates.', compare: 'style give you?' },
    privacy: { story: 'the place you use.', use: 'changes your day.', styles: 'screens the yard.', process: 'a privacy plan.', compare: 'vinyl for privacy?' },
  }[material];
  const plan = main.querySelector('#inside-fence');
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const eye = 'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7zm13 0a3 3 0 1 0-6 0 3 3 0 0 0 6 0';
  const panelIcon = 'M4 5h16v14H4zm5 0v14m6-14v14';
  const meshIcon = 'M4 4l16 16M4 12l8 8M12 4l8 8M20 4L4 20M12 4l-8 8m16 0-8 8';
  const poolIcon = 'M3 15q2 0 3-1.5 1-1.5 3 0t3 1.5 3-1.5 3 0 3 1.5M3 20q2 0 3-1.5 1-1.5 3 0t3 1.5 3-1.5 3 0 3 1.5M9 10V4m6 6V4';
  const svg = path => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
  const playbackButton = `<button type="button" class="privacy-plan-pause" aria-label="Pause the walkthrough" aria-pressed="false">
    <svg class="walkthrough-pause-icon" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>
    <svg class="walkthrough-play-icon" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5l12 7-12 7z"/></svg>
  </button>`;

  function setupPlayback(stage, subject = 'the walkthrough') {
    const pause = stage.querySelector('.privacy-plan-pause');
    pause.setAttribute('aria-label', `Pause ${subject}`);
    pause.addEventListener('click', () => {
      const paused = stage.classList.toggle('is-paused');
      pause.setAttribute('aria-pressed', String(paused));
      pause.setAttribute('aria-label', `${paused ? 'Play' : 'Pause'} ${subject}`);
    });
    const updateMotion = () => { pause.hidden = !motion.matches || !('IntersectionObserver' in window); };
    motion.addEventListener('change', updateMotion);
    updateMotion();
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => stage.classList.toggle('is-visible', entry.intersectionRatio >= .3), { threshold: .3 }).observe(stage);
    }
  }

  function heading(container, label, ending, color = 'fence-hub-blue') {
    if (label) {
      const badge = document.createElement('span');
      badge.className = 'cards-section-label';
      badge.textContent = label;
      container.prepend(badge);
    }
    const title = container.querySelector('h2');
    const text = title.textContent;
    if (text.toLowerCase().endsWith(ending)) {
      const accent = document.createElement('span');
      accent.className = color;
      accent.textContent = text.slice(-ending.length);
      title.replaceChildren(text.slice(0, -ending.length), accent);
    }
  }

  const story = main.querySelector('.service-story');
  story.id = 'start-with-the-yard';
  heading(story.querySelector('.story-heading'), null, accents.story);
  const storyPhotos = [
    ['gallery_vinyl.jpg', 'Solid vinyl privacy fence next to a garden'],
    ['wood.jpg', 'Cedar privacy fence along a lawn'],
    ['aluminum.jpg', 'A fenced backyard pool'],
  ];
  story.querySelectorAll('.flip-front img').forEach((image, index) => {
    const [file, alt] = storyPhotos[index];
    image.src = `/assets/${file}`;
    image.alt = alt;
  });

  function setupComponentCutaway() {
    const copy = plan.querySelector('.fence-interactive-copy');
    heading(copy, 'Inside the fence', vinyl ? 'a vinyl fence.' : chainLink ? 'chain-link fence.' : 'fence section.', vinyl ? 'services-gold' : 'fence-hub-blue');
    copy.querySelector('a.button').classList.add('cards-arrow');
    if (vinyl) {
      const dimensions = document.createElement('dl');
      dimensions.className = 'vinyl-cutaway-dimensions';
      dimensions.innerHTML = '<div><dt>8′</dt><dd>center to center</dd></div><div><dt>4′</dt><dd>above ground</dd></div><div><dt>4′</dt><dd>below ground</dd></div>';
      copy.querySelector('p').after(dimensions);
    }

    const original = plan.querySelector('.fence-diagram-image');
    const descriptionList = plan.querySelector('.fence-detail-list');
    const originalPoints = [...descriptionList.querySelectorAll('details')];
    const order = aluminum ? [0, 1, 2, 4, 3] : wood ? [0, 1, 4, 2, 3] : [0, 1, 2, 3, 4];
    const points = order.map(index => originalPoints[index]);
    const positions = {
      'chain-link': [['44.66%', '34.29%'], ['63.8%', '15.15%'], ['84.13%', '37.48%'], ['84.13%', '76.56%'], ['51.04%', '57.26%']],
      aluminum: [['49.4%', '20.85%'], ['37.45%', '34.36%'], ['85.9%', '28.76%'], ['49.4%', '57.34%'], ['85.9%', '76.06%']],
      wood: [['27.78%', '23.15%'], ['75.93%', '32.22%'], ['41.67%', '57.22%'], ['83.43%', '24.81%'], ['83.43%', '75.93%']],
    }[material] ?? [...original.querySelectorAll('.fence-hotspot')].map(button => [button.style.left, button.style.top]);
    const icons = chainLink ? [
      meshIcon,
      'M3 6h18M5 10v10m14-10v10',
      'M5 3v18m14-18v18M5 8h14m-14 8h14',
      'M3 9h18M12 3v18M8 17l4 4 4-4',
      'M2 16c4-2 8-2 10 0s6 2 10 0M12 4v8M9 9l3 3 3-3',
    ] : aluminum ? [
      'M3 6h18M3 12h18M3 18h18',
      'M4 8h16M4 16h16M7 4v16M17 4v16',
      'M8 3h8m-4 0v18m-4 0h8',
      'M2 16c4-2 8-2 10 0s6 2 10 0M12 4v8M9 9l3 3 3-3',
      'M3 9h18M12 3v18M8 17l4 4 4-4',
    ] : wood ? [
      'M5 21V6l1.5-3L8 6v15m2.5 0V6L12 3l1.5 3v15m2.5 0V6L17.5 3 19 6v15',
      'M3 8h18M3 16h18M6 4v16M18 4v16',
      'M2 16c4-2 8-2 10 0s6 2 10 0M12 4v8M9 9l3 3 3-3',
      'M9 2h6v14H9zM12 16v6',
      'M3 9h18M12 3v18M8 17l4 4 4-4',
    ] : [
      'M7 2h10l1 1v18l-1 1H7l-1-1V3zM12 6v12',
      'M12 2v20M7 7l1-1h8l1 1v3l-1 1H8l-1-1z',
      'M12 2v20M9 2h6M4 12h16',
      'M12 2v20m-5-8 1-1h8l1 1v3l-1 1H8l-1-1z',
      'M3 10h18M12 3v18M8 17l4 4 4-4',
    ];
    const stage = document.createElement('div');
    stage.className = `privacy-plan-stage vinyl-hotspot-stage ${material}-hotspot-stage`;
    const detailId = `${material}-hotspot-detail`;
    const effects = chainLink ? `
      <div class="chain-post-skins" aria-hidden="true"><div></div><div></div></div>
      <img class="chain-hardware-layer" src="/assets/chain-hardware.png" width="1254" height="1254" alt="" loading="lazy" aria-hidden="true">
      <div class="chain-mesh-weave" aria-hidden="true"><div class="chain-mesh-layer"></div></div>
      <div class="chain-cutaway-effects" aria-hidden="true">
        <div class="chain-rail-highlight"><i></i></div>
        <div class="chain-post-highlight"><i></i><i></i><i></i><i></i></div>
        <div class="chain-grade-highlight"><i></i></div>
        <div class="chain-foundation-highlight"><i></i><i></i></div>
      </div>` : aluminum ? `
      <div class="aluminum-cutaway-effects" aria-hidden="true">
        <div class="aluminum-rail-highlight"><i></i><i></i><i></i></div>
        <div class="aluminum-picket-highlight"><i></i><i></i><i></i></div>
        <div class="aluminum-post-highlight"></div>
        <div class="aluminum-grade-highlight"><i></i></div>
        <div class="aluminum-foundation-highlight"><i></i><i></i></div>
      </div>` : wood ? `
      <div class="cedar-rail-underlay" aria-hidden="true"><i></i><i></i><i></i></div>
      <div class="cedar-board-overlay" aria-hidden="true"></div>
      <div class="cedar-cutaway-effects" aria-hidden="true">
        <div class="cedar-rail-highlight"><i></i><i></i><i></i></div>
        <div class="cedar-gap-highlight"><span><i></i></span></div>
        <div class="cedar-post-highlight"><span></span><i></i><i></i><i></i></div>
        <div class="cedar-foundation-highlight"><i></i><i></i><span></span><span></span><b></b><b></b><b></b></div>
      </div>` : `
        <div class="vinyl-hotspot-sleeve-mask" aria-hidden="true">
          <span class="vinyl-hotspot-left-steel"></span>
          <span class="vinyl-hotspot-left-sleeve"></span>
          <span class="vinyl-hotspot-right-sleeve"></span>
        </div>
        <div class="vinyl-hotspot-effects" aria-hidden="true">
          <span class="vinyl-highlight-sleeve"></span><span class="vinyl-highlight-upper"></span>
          <span class="vinyl-highlight-steel"></span><span class="vinyl-highlight-lower"></span>
          <span class="vinyl-highlight-foundation"><i></i><i></i><i></i></span>
        </div>`;
    stage.innerHTML = `
      <div class="vinyl-hotspot-visual">
        <div class="vinyl-hotspot-plate">
          ${effects}
          ${positions.map(([x, y]) => `<button type="button" class="privacy-plan-dot" style="left:${x};top:${y}" aria-controls="${detailId}" aria-pressed="false"><span aria-hidden="true">+</span></button>`).join('')}
        </div>
        <div id="${detailId}" class="material-hotspot-callout" aria-live="off"></div>
      </div>
      <div class="privacy-plan-controls">
        <div class="privacy-plan-topics" role="group" aria-label="Inside the ${material} fence">
          ${points.map((_, index) => `<button type="button" aria-controls="${detailId}" aria-pressed="false">0${index + 1}<i aria-hidden="true"></i></button>`).join('')}
        </div>
        ${playbackButton}
      </div>`;
    const plate = stage.querySelector('.vinyl-hotspot-plate');
    const diagram = original.querySelector('img');
    if (chainLink) {
      diagram.src = '/assets/chain-inside.jpg';
      diagram.width = diagram.height = 1254;
      diagram.alt = 'Black chain-link cutaway showing mesh, hardware and steel posts above and below ground';
      setupChainMesh(stage);
    }
    if (aluminum) {
      diagram.src = '/assets/aluminum-ibeam-post-cutaway.webp';
      diagram.width = diagram.height = 1254;
      diagram.alt = 'Ornamental aluminum cutaway showing rails, pickets and I-beam posts above and below ground';
    }
    if (wood) {
      diagram.src = '/assets/cedar-steel-post-cutaway.webp';
      diagram.width = diagram.height = 1080;
      diagram.alt = 'Cedar fence cutaway showing boards, rails and driven steel posts above and below ground';
    }
    plate.prepend(diagram);
    const cedarBoards = wood ? makeCedarBoards(stage) : [];
    original.replaceWith(stage);
    descriptionList.remove();

    const info = stage.querySelector(`#${detailId}`);
    const dots = [...stage.querySelectorAll('.privacy-plan-dot')];
    const tabs = [...stage.querySelectorAll('.privacy-plan-topics button')];
    const panels = points.map((point, index) => {
      const label = {
        'chain-link': ['Mesh and finish.', 'Top framework.', 'Posts and corners.', 'Driven foundation.', 'Bottom clearance.'],
        aluminum: ['Smooth top and rails.', 'Picket openings.', 'I-beam post.', 'Grade and clearance.', 'Driven foundation.'],
        wood: ['Board pattern.', 'Rail and fastening.', 'Ground gap.', 'Post support.', 'Driven foundation.'],
      }[material]?.[index] ?? point.querySelector('summary').textContent.replace(/\.$/, '') + '.';
      dots[index].setAttribute('aria-label', label);
      tabs[index].setAttribute('aria-label', label);
      const panel = document.createElement('div');
      panel.className = 'material-hotspot-callout-panel';
      panel.innerHTML = `<div class="material-hotspot-callout-heading"><span class="privacy-plan-symbol">${svg(icons[index])}</span><span aria-hidden="true">0${index + 1} / 0${points.length}</span></div><strong></strong><p></p>`;
      panel.querySelector('strong').textContent = label;
      panel.querySelector('p').textContent = point.querySelector('p').textContent;
      info.append(panel);
      return panel;
    });

    function showPoint(index, announce = false) {
      if (stage.dataset.topic === String(index)) return;
      info.setAttribute('aria-live', announce ? 'polite' : 'off');
      stage.dataset.topic = index;
      const [x, y] = positions[index];
      info.dataset.side = parseFloat(x) > 50 ? 'left' : 'right';
      info.style.setProperty('--hotspot-x', x);
      info.style.setProperty('--hotspot-y', y);
      if (wood) {
        const openRange = [null, [44, 82], null, [79, 90], [79, 90]][index];
        cedarBoards.forEach(({ board, center }) => {
          board.classList.toggle('is-revealed', !!openRange && center >= openRange[0] && center <= openRange[1]);
        });
      }
      [dots, tabs].forEach(group => group.forEach((button, position) => button.setAttribute('aria-pressed', String(position === index))));
      panels.forEach((panel, position) => panel.setAttribute('aria-hidden', String(position !== index)));
      if (motion.matches) {
        info.getAnimations().forEach(animation => animation.cancel());
        info.animate([{ opacity: 0, scale: .92 }, { opacity: 1, scale: 1 }], { duration: 420, easing: 'cubic-bezier(.3,1.4,.5,1)' });
      }
    }

    [dots, tabs].forEach(group => group.forEach((button, index) => {
      button.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') showPoint(index); });
      button.addEventListener('focus', () => showPoint(index, true));
      button.addEventListener('click', () => showPoint(index, true));
    }));
    tabs.forEach((tab, index) => tab.querySelector('i').addEventListener('animationend', () => showPoint((index + 1) % tabs.length)));
    const tilt = vinyl ? plate : stage.querySelector('.vinyl-hotspot-visual');
    stage.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse' || !motion.matches) return;
      const bounds = stage.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - .5;
      const y = (event.clientY - bounds.top) / bounds.height - .5;
      tilt.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 6}deg)`;
    });
    stage.addEventListener('pointerleave', () => { tilt.style.transform = ''; });
    setupPlayback(stage);
    showPoint(0);
  }

  function setupChainMesh(stage) {
    const weave = stage.querySelector('.chain-mesh-weave');
    const mesh = weave.querySelector('.chain-mesh-layer');
    const edges = Array.from({ length: 25 }, (_, index) => {
      const left = index * 4.0594;
      const right = Math.min(100, left + 4.0594);
      const start = Math.round((8 + index * (49.92 / 24)) * 10) / 10;
      const marker = document.createElement('span');
      marker.style.left = `${left}%`;
      marker.style.width = `${right - left}%`;
      weave.append(marker);
      return { left, right, start, marker };
    });
    let frame = 0;
    let clock;

    function draw(phase) {
      // A single mask keeps the mesh and all of its gold tips on the same frame.
      const outline = ['0 0', '100% 0'];
      for (let index = edges.length - 1; index >= 0; index--) {
        const { left, right, start, marker } = edges[index];
        const elapsed = phase - start;
        const progress = Math.max(0, Math.min(1, elapsed / 14));
        const depth = `${(100 * progress ** 2 * (3 - 2 * progress)).toFixed(2)}%`;
        outline.push(`${right}% ${depth}`, `${left}% ${depth}`);
        marker.style.top = depth;
        marker.style.opacity = String(Math.max(0, Math.min(1, elapsed, 14 - elapsed)));
      }
      mesh.style.clipPath = `polygon(${outline.join(',')})`;
    }

    function update() {
      const progress = clock?.effect.getComputedTiming().progress;
      if (progress != null) draw(progress * 100);
      if (clock?.playState === 'running' && !document.hidden) frame = requestAnimationFrame(update);
    }

    function sync() {
      cancelAnimationFrame(frame);
      clock = weave.getAnimations().find(animation => animation.animationName === 'chain-mesh-cover');
      update();
    }

    draw(100 * 1.45 / 6);
    new MutationObserver(sync).observe(stage, { attributes: true, attributeFilter: ['class', 'data-topic'] });
    motion.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
  }

  function makeCedarBoards(stage) {
    const overlay = stage.querySelector('.cedar-board-overlay');
    const rails = stage.querySelector('.cedar-rail-highlight');
    return Array.from({ length: 19 }, (_, index) => {
      const left = 14.722 + 3.815 * index;
      const width = index === 18 ? 2.444 : 3.815;
      const center = left + width / 2;
      const board = document.createElement('i');
      board.style.setProperty('--board-left', `${left}%`);
      board.style.setProperty('--board-width', `${width}%`);
      board.style.setProperty('--image-width', `${10000 / width}%`);
      board.style.setProperty('--image-x', `${left / (100 - width) * 100}%`);
      board.style.setProperty('--board-delay', `${(index % 6) * 40}ms`);
      overlay.append(board);

      if (index < 8) {
        [12.69, 32.31, 51.94].forEach(top => {
          const fastener = document.createElement('b');
          fastener.style.left = `${center}%`;
          fastener.style.top = `${top}%`;
          fastener.style.setProperty('--fastener-delay', `${index * 45}ms`);
          rails.append(fastener);
        });
      }
      return { board, center };
    });
  }

  function setupPrivacyPlan() {
    const points = [...plan.querySelectorAll('.fence-detail-list details')].map(detail => detail.querySelector('p').textContent);
    const labels = ['Sightline', 'Height', 'Ground gap', 'Solid panel'];
    const positions = [[50, 34], [96.4, 24], [50, 94], [26, 58]];
    const icons = [eye, 'M12 3v18M8 7l4-4 4 4M8 17l4 4 4-4', 'M3 18h18M5 10h14m-7-7v12', panelIcon];
    const planCopy = plan.querySelector('.fence-interactive-copy');
    heading(planCopy, 'The privacy plan', 'privacy fence plan.');
    planCopy.querySelector('a').classList.add('cards-arrow');
    const stage = document.createElement('div');
    stage.className = 'privacy-plan-stage privacy-walkthrough-stage';
    stage.innerHTML = `
      <div class="privacy-plan-visual">
      <div class="privacy-plan-frame">
      <div class="privacy-plan-material-name" aria-hidden="true"><span>Solid vinyl</span><span>Cedar privacy</span><span>Board-on-board cedar</span></div>
      <div class="privacy-plan-plate">
        <img src="/assets/vinyl-inside.png" width="552" height="373" alt="Inside a vinyl privacy panel with steel posts, rails and channels" loading="lazy">
        <div class="privacy-plan-skin" aria-hidden="true"></div>
        <div class="privacy-plan-sighting privacy-plan-effect" aria-hidden="true"><span class="privacy-plan-screen"></span><span class="privacy-plan-sightline"><span>${svg(eye)}</span></span></div>
        <div class="privacy-plan-posts privacy-plan-effect" aria-hidden="true"><span></span><span></span></div>
        <div class="privacy-plan-infill privacy-plan-effect" aria-hidden="true">
          <img class="privacy-plan-cedar" src="/assets/cedar-privacy.png" width="273" height="196" alt="" loading="lazy">
          <img class="privacy-plan-board" src="/assets/board-on-board.png" width="273" height="196" alt="" loading="lazy">
        </div>
        <div class="privacy-plan-foundation privacy-plan-effect" aria-hidden="true"><span><i></i><i></i><i></i></span><span><i></i><i></i><i></i></span></div>
        <div class="privacy-plan-grade privacy-plan-effect" aria-hidden="true"><span class="privacy-plan-ground"></span><span class="privacy-plan-gap-left"></span><span class="privacy-plan-gap-right"></span></div>
        ${positions.map(([x, y], index) => `<button type="button" class="privacy-plan-dot" style="left:${x}%;top:${y}%" aria-label="Show ${labels[index].toLowerCase()}" aria-controls="privacy-plan-detail" aria-pressed="false"><span aria-hidden="true">+</span></button>`).join('')}
      </div>
      </div>
      <div id="privacy-plan-detail" class="material-hotspot-callout" aria-live="off"></div>
      </div>
      <div class="privacy-plan-controls">
        <div class="privacy-plan-topics" role="group" aria-label="Privacy fence details">
          ${labels.map((label, index) => `<button type="button" aria-controls="privacy-plan-detail" aria-pressed="false"><span aria-hidden="true">0${index + 1}</span> ${label}<i aria-hidden="true"></i></button>`).join('')}
        </div>
        ${playbackButton}
      </div>`;
    plan.querySelector('.fence-diagram-image').replaceWith(stage);
    plan.querySelector('.fence-detail-list').remove();

    const skin = stage.querySelector('.privacy-plan-skin');
    const strips = Array.from({ length: 32 }, (_, index) => {
      const strip = document.createElement('i');
      strip.style.left = `${index / 32 * 100}%`;
      strip.style.backgroundPosition = `${index / 31 * 100}% 0`;
      skin.append(strip);
      return strip;
    });
    const plate = stage.querySelector('.privacy-plan-plate');
    const frame = stage.querySelector('.privacy-plan-frame');
    const dots = [...stage.querySelectorAll('.privacy-plan-dot')];
    const tabs = [...stage.querySelectorAll('.privacy-plan-topics button')];
    const detail = stage.querySelector('#privacy-plan-detail');
    const panels = labels.map((label, index) => {
      const panel = document.createElement('div');
      panel.className = 'material-hotspot-callout-panel';
      panel.innerHTML = `<div class="material-hotspot-callout-heading"><span class="privacy-plan-symbol">${svg(icons[index])}</span><span aria-hidden="true">0${index + 1} / 0${labels.length}</span></div><strong></strong><p></p>`;
      panel.querySelector('strong').textContent = label;
      panel.querySelector('p').textContent = points[index];
      detail.append(panel);
      return panel;
    });
    let current = -1;

    function positionCallout() {
      if (current < 0) return;
      const [x, y] = positions[current];
      const pointX = plate.offsetLeft + plate.clientWidth * x / 100;
      const pointY = plate.offsetTop + plate.clientHeight * y / 100;
      const left = x >= 50;
      detail.dataset.side = left ? 'left' : 'right';
      detail.style.setProperty('--hotspot-x', `${pointX}px`);
      detail.style.setProperty('--hotspot-room', `${left ? pointX : frame.clientWidth - pointX}px`);
      const halfHeight = detail.offsetHeight / 2;
      const groundClearance = Math.max(16, plate.clientWidth * .045);
      const bottomLimit = current === 2 ? plate.offsetTop + plate.clientHeight - groundClearance : frame.clientHeight - 8;
      const center = Math.max(halfHeight + 8, Math.min(pointY, bottomLimit - halfHeight));
      detail.style.setProperty('--hotspot-y', `${center}px`);
      detail.style.setProperty('--hotspot-arrow-y', `${pointY - center}px`);
    }

    function select(index, announce = false) {
      if (index === current) return;
      current = index;
      stage.dataset.topic = index;
      [dots, tabs].forEach(group => group.forEach((button, position) => button.setAttribute('aria-pressed', String(position === index))));
      detail.setAttribute('aria-live', announce ? 'polite' : 'off');
      panels.forEach((panel, position) => panel.setAttribute('aria-hidden', String(position !== index)));
      positionCallout();
      if (motion.matches) {
        detail.getAnimations().forEach(animation => animation.cancel());
        detail.animate([{ opacity: 0, scale: .92 }, { opacity: 1, scale: 1 }], { duration: 420, easing: 'cubic-bezier(.3,1.4,.5,1)' });
      }
      strips.forEach((strip, position) => {
        const edge = Math.min(position, strips.length - 1 - position);
        strip.style.setProperty('--privacy-reveal', index === 1 && edge < 3 ? '100%' : '0%');
        strip.style.setProperty('--privacy-delay', `${index === 1 ? edge * .08 : (2 - Math.min(edge, 2)) * .05}s`);
      });
    }

    [dots, tabs].forEach(group => group.forEach((button, index) => {
      button.addEventListener('click', () => select(index, true));
      button.addEventListener('focus', () => select(index, true));
      button.addEventListener('pointerenter', event => {
        if (event.pointerType === 'mouse') select(index);
      });
    }));
    tabs.forEach((tab, index) => tab.querySelector('i').addEventListener('animationend', () => select((index + 1) % tabs.length)));
    stage.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse' || !motion.matches) return;
      const bounds = stage.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - .5;
      const y = (event.clientY - bounds.top) / bounds.height - .5;
      frame.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 6}deg)`;
    });
    stage.addEventListener('pointerleave', () => {
      frame.style.transform = '';
    });
    setupPlayback(stage);
    select(0);
    if ('ResizeObserver' in window) {
      const resize = new ResizeObserver(positionCallout);
      resize.observe(frame);
      resize.observe(detail);
    }
  }

  if (!privacy) setupComponentCutaway();
  else setupPrivacyPlan();

  const everyday = main.querySelector('.service-offer');
  heading(everyday.querySelector('.offer-heading'), 'Everyday use', accents.use);
  const benefits = ['M6 12V9a6 6 0 0 1 12 0v3M4 20v-6l2-2h12l2 2v6m-16-3h16', 'M8 15c2-1 2-4 4-4s2 3 4 4 3 2 2 4-4 2-6 1c-2 1-5 1-6-1s0-3 2-4zM6 9h.01M10 5h.01M15 5h.01M19 9h.01', 'M3 11l9-8 9 8M6 10v11h12V10m-8 11v-6h4v6', 'M3 19h18M4 15l6-6 4 4 6-7m-5 0h5v5'];
  const vinylBenefits = [benefits[0], 'M3 7h18M3 17h18M6 4v16m4-16v16m4-16v16m4-16v16', benefits[1], 'M12 3c3 4 6 7 6 11a6 6 0 1 1-12 0c0-4 3-7 6-11z'];
  const woodBenefits = [benefits[0], vinylBenefits[1], 'M4 20h16M5 20V6l2-2 2 2v14m1 0V6l2-2 2 2v14m1 0V6l2-2 2 2v14', 'M3 6h18v12H3zm9 0v12m-9-8h18m-18 4h18'];
  const useIcons = { 'chain-link': [benefits[1], eye, woodBenefits[3], 'M10 7h-3a5 5 0 0 0 0 10h3a5 5 0 0 0 0-10Zm7 0h-3a5 5 0 0 0 0 10h3a5 5 0 0 0 0-10Z'], aluminum: [vinylBenefits[1], benefits[1], poolIcon, woodBenefits[3]], wood: woodBenefits, vinyl: vinylBenefits, privacy: benefits }[material];
  everyday.querySelectorAll('.offer-list article').forEach((card, index) => {
    const icon = document.createElement('span');
    icon.className = 'privacy-benefit-icon';
    icon.innerHTML = svg(useIcons[index]);
    card.prepend(icon);
  });
  setupEverydayUses(everyday);

  function setupEverydayUses(section) {
    const list = section.querySelector('.offer-list');
    const outcome = section.querySelector('.offer-result');
    const intro = section.querySelector('.offer-heading');
    const introTitle = document.createElement('div');
    introTitle.className = 'privacy-use-title';
    introTitle.append(intro.querySelector('.cards-section-label'), intro.querySelector('h2'));
    intro.prepend(introTitle);
    const cedar = '<img src="/assets/cedar-privacy-cutout.webp" width="640" height="460" alt="" loading="lazy">';
    const boardOnBoard = '<img src="/assets/board-on-board-cutout.webp" width="640" height="460" alt="" loading="lazy">';
    const solidVinyl = '<img src="/assets/vinyl-privacy.png" width="261" height="185" alt="" loading="lazy">';
    const classicPicket = '<img src="/assets/vinyl-classic-picket.png" width="261" height="125" alt="" loading="lazy">';
    const smoothPicket = '<img src="/assets/vinyl-smooth-top-picket.png" width="260" height="124" alt="" loading="lazy">';
    const woodPrivacy = '<img src="/assets/wood-privacy-cutout.webp" width="640" height="472" alt="" loading="lazy">';
    const woodPicket = '<img src="/assets/wood-scalloped-picket-cutout.webp" width="640" height="312" alt="" loading="lazy">';
    const horizontalWood = '<img src="/assets/wood-horizontal-board-on-board-cutout.webp" width="640" height="614" alt="" loading="lazy">';
    const aluminumFour = '<img src="/assets/aluminum-4ft.png" width="247" height="134" alt="" loading="lazy">';
    const aluminumFive = '<img src="/assets/aluminum-5ft.png" width="249" height="174" alt="" loading="lazy">';
    const chainPanel = '<span class="chain-panel-illustration"></span>';
    const patioPanel = wood ? woodPrivacy : vinyl ? solidVinyl : cedar;
    const gatePanel = chainLink ? chainPanel : aluminum ? aluminumFive : wood ? woodPrivacy : boardOnBoard;
    const compareLabels = chainLink ? ['Black-coated', 'Galvanized'] : wood ? ['Yard', 'Street'] : ['Wood', 'Vinyl'];
    const petPreview = `
      <div class="privacy-use-view privacy-use-pet">
        <span class="privacy-use-marker">${svg(benefits[1])}</span>
        <div class="privacy-use-picture">${chainLink ? chainPanel : aluminum ? aluminumFour : vinyl ? smoothPicket : solidVinyl}<i class="privacy-use-gap"></i></div>
      </div>`;
    const borderPreview = `
      <div class="privacy-use-view privacy-use-border">
        <i class="privacy-use-light"></i>
        <div class="privacy-use-picture">${chainLink ? chainPanel : aluminum ? aluminumFour : wood ? woodPicket : classicPicket}</div>
      </div>`;
    const gatePreview = `
      <div class="privacy-use-view privacy-use-access">
        <div class="privacy-use-picture privacy-use-gate">
          <span>${gatePanel}</span><span>${gatePanel}<i></i></span>
        </div>
        <i class="privacy-use-path"></i>
      </div>`;
    const patioPreview = `
      <div class="privacy-use-view privacy-use-patio">
        <span class="privacy-use-marker">${svg(eye)}</span><i class="privacy-use-sightline"></i>
        <div class="privacy-use-picture">${patioPanel}</div>
      </div>`;
    const finishPreview = `
      <div class="privacy-use-view privacy-use-materials">
        <div class="privacy-use-material-labels"><span>${compareLabels[0]}</span><span>${compareLabels[1]}</span></div>
        <div class="privacy-use-picture privacy-use-flip">
          <span>${chainLink ? chainPanel : wood ? horizontalWood : cedar}</span>
          <span>${chainLink ? '<span class="chain-panel-illustration chain-silver-finish"></span>' : wood ? horizontalWood : solidVinyl}</span>
        </div>
      </div>`;
    const previews = chainLink ? `
      ${petPreview}
      ${borderPreview}
      ${gatePreview}
      ${finishPreview}` : aluminum ? `
      ${borderPreview}
      ${petPreview}
      <div class="privacy-use-view aluminum-use-pool">
        <div class="aluminum-use-pool-plan">
          <span></span>
          <svg viewBox="0 0 400 240" preserveAspectRatio="none" aria-hidden="true">
            <rect x="6" y="6" width="388" height="228" rx="18" pathLength="100"/>
          </svg>
        </div>
        <div class="privacy-use-picture">${aluminumFive}</div>
      </div>
      ${gatePreview}` : vinyl ? `
      ${patioPreview}
      ${borderPreview}
      ${petPreview}
      <div class="privacy-use-view privacy-use-upkeep">
        <div class="privacy-use-picture">
          ${solidVinyl}
          <span class="privacy-use-shine"></span>
          <i class="privacy-use-drop"></i><i class="privacy-use-drop"></i><i class="privacy-use-drop"></i>
        </div>
      </div>` : `
      ${patioPreview}
      ${wood ? borderPreview : petPreview}
      ${finishPreview}
      ${gatePreview}`;
    const feature = document.createElement('div');
    feature.className = 'privacy-uses';
    feature.innerHTML = `
      <div class="privacy-use-stage">
        <div id="privacy-use-preview" class="privacy-use-preview" aria-hidden="true">${previews}</div>
        ${playbackButton}
      </div>`;
    section.classList.add('privacy-everyday');
    section.id = 'everyday-use';
    list.replaceWith(feature);
    list.className = 'privacy-use-options';
    feature.append(list);
    feature.querySelector('.privacy-use-stage').append(outcome);

    const views = [...feature.querySelectorAll('.privacy-use-view')];
    const cards = [...list.querySelectorAll('article')];
    const triggers = cards.map((card, index) => {
      const title = card.querySelector('h3');
      const description = card.querySelector('p');
      const button = document.createElement('button');
      const progress = document.createElement('span');
      title.id = `privacy-use-title-${index + 1}`;
      description.id = `privacy-use-description-${index + 1}`;
      card.querySelector('.offer-index').setAttribute('aria-hidden', 'true');
      button.className = 'privacy-use-trigger';
      button.type = 'button';
      button.setAttribute('aria-labelledby', title.id);
      button.setAttribute('aria-describedby', description.id);
      button.setAttribute('aria-controls', 'privacy-use-preview');
      progress.className = 'privacy-use-progress';
      progress.setAttribute('aria-hidden', 'true');
      card.append(progress, button);
      button.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') selectUse(index); });
      button.addEventListener('focus', () => selectUse(index));
      button.addEventListener('click', () => selectUse(index));
      progress.addEventListener('animationend', () => {
        if (cards[index].classList.contains('is-active')) selectUse((index + 1) % cards.length);
      });
      return button;
    });

    function selectUse(index) {
      cards.forEach((card, position) => {
        const selected = position === index;
        card.classList.toggle('is-active', selected);
        views[position].classList.toggle('is-active', selected);
        triggers[position].setAttribute('aria-pressed', String(selected));
      });
    }

    selectUse(0);
    setupPlayback(feature, 'the previews');
  }

  heading(main.querySelector('.fence-style-heading'), null, accents.styles, 'services-gold');
  if (privacy) main.querySelector('.fence-style-grid .flip-front img').src = '/assets/vinyl-outside.png';
  if (chainLink) {
    const illustrations = ['Black-coated mesh and framework', 'Terminal post and mesh at a chain-link boundary'];
    main.querySelectorAll('.fence-style-grid .flip-front img').forEach((image, index) => {
      if (index >= illustrations.length) return;
      const imageBox = document.createElement('div');
      imageBox.className = 'chain-component-art';
      imageBox.setAttribute('role', 'img');
      imageBox.setAttribute('aria-label', illustrations[index]);
      const panel = document.createElement('span');
      panel.className = index === 0 ? 'chain-panel-illustration' : 'chain-panel-illustration chain-corner-illustration';
      imageBox.append(panel);
      image.replaceWith(imageBox);
    });
  }
  const installation = main.querySelector('.fence-install-feature');
  installation.id = `${material}-installation`;
  const installIntro = installation.querySelector('.six-intro');
  heading(installIntro, 'The installation', chainLink ? 'chain-link installation.' : `${material} fence installation.`);
  const installAction = installIntro.querySelector('a');
  installAction.classList.add('cards-arrow');
  const installCopy = document.createElement('div');
  installCopy.className = 'privacy-install-intro-copy';
  installCopy.append(installIntro.querySelector('p'), installAction);
  installIntro.append(installCopy);

  const photo = installation.querySelector('.spec-image > img');
  if (chainLink) {
    photo.src = '/assets/chainlink.jpg';
    photo.alt = 'Black chain-link fence and walk gate enclosing a residential yard';
  }
  if (privacy || vinyl) {
    photo.src = vinyl ? '/assets/gallery_vinyl.jpg' : '/assets/wood.jpg';
    photo.alt = vinyl ? 'White vinyl privacy fence beside a garden' : 'A cedar privacy fence along a residential yard';
  }
  const specs = [...installation.querySelectorAll('.spec-point')];
  const parts = document.createElement('div');
  parts.className = 'privacy-install-parts';
  const photoPanel = document.createElement('div');
  photoPanel.className = 'privacy-install-photo';
  photoPanel.innerHTML = '<div class="privacy-install-current" aria-live="off"><div class="privacy-install-current-label"><b aria-hidden="true"></b><span></span></div><span class="privacy-install-meter" aria-hidden="true"></span></div>';
  photoPanel.prepend(photo);
  parts.append(photoPanel);
  const partIndicator = photoPanel.querySelector('.privacy-install-current');
  const currentLabel = partIndicator.querySelector('.privacy-install-current-label');
  const currentNumber = currentLabel.querySelector('b');
  const currentTitle = currentLabel.querySelector('span');
  const meter = partIndicator.querySelector('.privacy-install-meter');
  const markers = specs.map(() => meter.appendChild(document.createElement('i')));
  const partIcons = [
    'M3 17h18M6 17v-3M10 17v-5M14 17v-3M18 17v-5M4 7h16M7 4 4 7l3 3m10-6 3 3-3 3',
    'M5 4h14l1 1v14l-1 1H5l-1-1V5zm4 0v16m6-16v16',
    'M3 13h18m-11 0V3h4v10m-6 0 1 8h6l1-8',
    'M3 19h5v-5h5v-5h5V5h3',
    'M5 5h14l1 1v13l-1 1H5l-1-1V6zm-1 4h16m-16 7h16M12 5v15m2.5-7.5h.1',
    'M9 4H5v17h14V4h-4m-6-1h6v3H9zm0 9 2 2 4-4m-6 7h6',
  ];
  if (!privacy) {
    partIcons[0] = partIcons[3];
    partIcons[3] = 'M3 6h18M3 18h18M5 4v16m4-14v12m6-12v12m4-14v16';
  }
  const titles = specs.map(spec => spec.dataset.title);
  const numbers = specs.map((_, index) => String(index + 1).padStart(2, '0'));
  let activePart = -1;

  function selectPart(index, announce = false) {
    if (index === activePart) return;
    activePart = index;
    partCards.forEach((card, position) => card.setAttribute('aria-pressed', String(position === index)));
    markers.forEach((marker, position) => marker.classList.toggle('is-current', position === index));
    partIndicator.setAttribute('aria-live', announce ? 'polite' : 'off');
    currentNumber.textContent = numbers[index];
    currentTitle.textContent = titles[index];
    if (motion.matches) {
      currentLabel.getAnimations().forEach(animation => animation.cancel());
      currentLabel.animate([{ opacity: .4, translate: '0 6px' }, { opacity: 1, translate: '0 0' }], { duration: 300, easing: 'ease-out' });
    }
  }

  const partCards = specs.map((spec, index) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'privacy-install-part';
    card.style.setProperty('--part-index', index + 1);
    const titleId = `privacy-install-part-${index + 1}`;
    card.setAttribute('aria-labelledby', titleId);
    card.setAttribute('aria-describedby', `${titleId}-description`);
    card.innerHTML = `<span class="privacy-install-part-top" aria-hidden="true"><span class="privacy-install-part-icon">${svg(partIcons[index])}</span><span class="privacy-install-part-number">${numbers[index]}</span></span><strong id="${titleId}"></strong><span id="${titleId}-description" class="privacy-install-part-description"></span>`;
    card.querySelector('strong').textContent = titles[index];
    card.querySelector('.privacy-install-part-description').textContent = spec.dataset.description;
    card.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') selectPart(index); });
    card.addEventListener('focus', () => selectPart(index, true));
    card.addEventListener('click', () => selectPart(index, true));
    parts.append(card);
    return card;
  });
  installation.querySelector('.spec-image').replaceWith(parts);
  selectPart(0);

  parts.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || !motion.matches) return;
    const bounds = photoPanel.getBoundingClientRect();
    const positions = partCards.map(card => card.getBoundingClientRect());
    photoPanel.style.setProperty('--photo-x', `${((event.clientX - bounds.left) / bounds.width - .5) * -14}px`);
    photoPanel.style.setProperty('--photo-y', `${((event.clientY - bounds.top) / bounds.height - .5) * -10}px`);
    partCards.forEach((card, index) => {
      card.style.setProperty('--pointer-x', `${event.clientX - positions[index].left}px`);
      card.style.setProperty('--pointer-y', `${event.clientY - positions[index].top}px`);
    });
  });
  parts.addEventListener('pointerleave', () => {
    photoPanel.style.removeProperty('--photo-x');
    photoPanel.style.removeProperty('--photo-y');
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      parts.classList.toggle('is-in-view', entry.isIntersecting);
      if (entry.isIntersecting) parts.classList.add('has-entered');
    }, { threshold: .2 }).observe(parts);
  }

  const process = main.querySelector('.service-process');
  process.id = 'how-it-works';
  heading(process.querySelector('.process-intro'), 'How it works', accents.process);
  const comparison = main.querySelector('.service-comparison');
  comparison.classList.add('hub-compare');
  comparison.id = privacy ? 'wood-or-vinyl' : `compare-${material}-styles`;
  const comparisonHeading = comparison.querySelector('.comparison-heading');
  comparisonHeading.classList.add('hub-section-heading');
  heading(comparisonHeading, 'Compare', accents.compare, 'services-gold');
  const table = comparison.querySelector('table');
  table.setAttribute('aria-label', privacy ? 'Wood and vinyl privacy fence comparison' : `${material[0].toUpperCase()}${material.slice(1)} fencing style comparison`);
  table.setAttribute('role', 'table');
  table.querySelector('tbody').setAttribute('role', 'rowgroup');
  const columns = Array.from(table.querySelectorAll('thead th'), cell => cell.textContent);
  table.querySelectorAll('tbody tr').forEach((row, index) => {
    row.setAttribute('role', 'row');
    const woodIcon = 'M5 20V7l2-2 2 2v13M10 20V6l2-2 2 2v14M15 20V7l2-2 2 2v13';
    const picketIcon = 'M3 8h18M3 16h18M6 4v16M10 4v16M14 4v16M18 4v16';
    const materialIcons = {
      'chain-link': [benefits[1], meshIcon, panelIcon],
      aluminum: [picketIcon, panelIcon, poolIcon],
      wood: [woodIcon, panelIcon, picketIcon],
      vinyl: [panelIcon, picketIcon, woodIcon],
      privacy: [woodIcon, woodIcon, panelIcon],
    }[material];
    const rowIcons = [materialIcons[index], 'M5 12l4 4L19 6', eye];
    Array.from(row.cells).forEach((cell, column) => {
      cell.setAttribute('role', column ? 'cell' : 'rowheader');
      const content = document.createElement('span');
      content.className = 'fence-hub-table-content';
      const copy = document.createElement('span');
      copy.append(...cell.childNodes);
      if (column) {
        const label = document.createElement('small');
        label.className = 'fence-hub-table-label';
        label.setAttribute('aria-hidden', 'true');
        label.textContent = columns[column];
        copy.prepend(label);
      }
      const icon = document.createElement('span');
      icon.className = 'fence-hub-table-icon';
      icon.innerHTML = svg(rowIcons[column]);
      content.append(icon, copy);
      cell.append(content);
    });
  });
  comparison.querySelectorAll('.editorial-links a').forEach(link => link.classList.add('cards-arrow'));
})();
