(() => {
  const main = document.querySelector('#main');
  const gallery = main.querySelector('.gallery');
  if (!gallery) return;

  const section = gallery.closest('section');
  section.id = 'project-gallery';
  gallery.id = 'project-photos';
  const heading = section.querySelector('.section-header');
  const label = document.createElement('span');
  label.className = 'cards-section-label';
  label.textContent = 'Project photos';
  heading.querySelector('.eyebrow')?.remove();
  heading.prepend(label);
  heading.querySelector('h2').innerHTML = 'Browse by <span class="work-blue">material.</span>';
  const filters = section.querySelector('.filter-row');
  filters.setAttribute('role', 'group');
  filters.setAttribute('aria-label', 'Filter project photos by fence material');
  const status = document.createElement('span');
  status.className = 'ow-visually-hidden';
  status.setAttribute('role', 'status');
  filters.after(status);

  const dialog = document.createElement('dialog');
  dialog.className = 'ow-gallery-dialog';
  dialog.setAttribute('aria-labelledby', 'ow-gallery-title');
  dialog.innerHTML = `
    <div class="ow-viewer">
      <div class="ow-viewer-bar">
        <div class="ow-viewer-nav">
          <button type="button" data-step="-1" aria-label="Previous project photo">←</button>
          <span aria-live="polite"></span>
          <button type="button" data-step="1" aria-label="Next project photo">→</button>
        </div>
        <button type="button" class="ow-viewer-close" aria-label="Close project photo" autofocus>×</button>
      </div>
      <img alt="">
      <div class="ow-viewer-copy"><h2 id="ow-gallery-title"></h2><p></p>
        <a class="button button-blue cards-arrow" href="/contact/">Request a Free Fence Quote</a>
      </div>
    </div>`;
  document.body.append(dialog);
  const nav = dialog.querySelector('.ow-viewer-nav');
  const viewImage = dialog.querySelector('img');
  const viewTitle = dialog.querySelector('h2');
  const viewNotes = dialog.querySelector('p');
  const counter = nav.querySelector('span');
  let activeProjects = [];
  let index = 0;
  let opener;

  function showProject(position) {
    index = (position + activeProjects.length) % activeProjects.length;
    const { image, title, notes } = activeProjects[index];
    viewImage.src = image.currentSrc || image.src;
    viewImage.alt = image.alt;
    viewTitle.textContent = title;
    viewNotes.textContent = notes;
    counter.textContent = `${index + 1} / ${activeProjects.length}`;
    nav.hidden = activeProjects.length < 2;
  }

  const materials = { vinyl: 'Vinyl', wood: 'Wood', aluminum: 'Aluminum' };
  const projects = [...gallery.querySelectorAll('.gallery-item')].map((original, position) => {
    const card = document.createElement('article');
    card.className = 'gallery-item ow-gallery-card';
    card.dataset.type = original.dataset.type;
    const caption = original.querySelector('.caption');
    const title = caption.querySelector('h3').textContent.trim();
    const image = original.querySelector('img');
    const notes = original.querySelector('.gallery-flip-back p')?.textContent ?? caption.querySelector('p').textContent;
    const inner = document.createElement('div');
    inner.className = 'ow-gallery-inner';
    const front = document.createElement('div');
    front.className = 'ow-gallery-front';
    const back = document.createElement('div');
    back.className = 'ow-gallery-back';
    back.id = `ow-project-notes-${position + 1}`;
    back.inert = true;
    const flip = document.createElement('button');
    flip.className = 'ow-gallery-photo';
    flip.type = 'button';
    flip.setAttribute('aria-label', `See project notes for ${title}`);
    flip.setAttribute('aria-controls', back.id);
    flip.setAttribute('aria-expanded', 'false');
    const tag = document.createElement('span');
    tag.className = 'ow-gallery-tag';
    tag.textContent = materials[card.dataset.type];
    const flipIcon = document.createElement('span');
    flipIcon.className = 'ow-card-turn';
    flipIcon.setAttribute('aria-hidden', 'true');
    flipIcon.textContent = '↻';
    flip.append(image, tag, flipIcon);
    front.append(flip, caption);

    const heading = document.createElement('h3');
    heading.textContent = title;
    const details = document.createElement('p');
    details.textContent = notes;
    const backButton = document.createElement('button');
    backButton.className = 'ow-card-turn';
    backButton.type = 'button';
    backButton.textContent = '↻';
    backButton.setAttribute('aria-label', `Return to the photo for ${title}`);
    const button = document.createElement('button');
    button.className = 'ow-gallery-open cards-arrow';
    button.type = 'button';
    button.textContent = 'View full photo';
    button.setAttribute('aria-haspopup', 'dialog');
    back.append(backButton, heading, details, button);
    inner.append(front, back);
    card.append(inner);
    original.replaceWith(card);
    const project = { card, image, title, notes };
    let pinned = false;
    let hovered = false;

    function showBack(show, moveFocus = false) {
      const visibleFace = show ? back : front;
      const hiddenFace = show ? front : back;
      visibleFace.inert = false;
      card.classList.toggle('is-flipped', show);
      flip.setAttribute('aria-expanded', String(show));
      if (moveFocus) (show ? backButton : flip).focus({ preventScroll: true });
      hiddenFace.inert = true;
    }

    flip.addEventListener('click', () => {
      pinned = true;
      showBack(true, true);
    });
    function returnToFront() {
      pinned = false;
      showBack(false, true);
    }
    backButton.addEventListener('click', returnToFront);
    back.addEventListener('keydown', event => {
      if (event.key === 'Escape') returnToFront();
    });
    card.addEventListener('pointerenter', event => {
      hovered = event.pointerType === 'mouse';
      if (hovered && !front.contains(document.activeElement)) showBack(true);
    });
    card.addEventListener('pointerleave', () => {
      hovered = false;
      if (!pinned && !back.contains(document.activeElement) && opener !== button) showBack(false);
    });
    back.addEventListener('focusout', () => queueMicrotask(() => {
      if (!hovered && !pinned && !back.contains(document.activeElement) && opener !== button) showBack(false);
    }));
    button.addEventListener('click', () => {
      opener = button;
      activeProjects = projects.filter(item => !item.card.hidden);
      showProject(activeProjects.indexOf(project));
      dialog.showModal();
    });
    return project;
  });

  for (const button of filters.querySelectorAll('.filter-button')) {
    const filter = button.dataset.filter;
    const count = projects.filter(project => filter === 'all' || project.card.dataset.type === filter).length;
    const badge = document.createElement('span');
    badge.className = 'ow-filter-count';
    badge.textContent = count;
    button.setAttribute('aria-controls', gallery.id);
    button.append(badge);
  }
  filters.addEventListener('click', event => {
    if (!event.target.closest('.filter-button')) return;
    const count = projects.filter(project => !project.card.hidden).length;
    status.textContent = `${count} project ${count === 1 ? 'photo' : 'photos'} shown.`;
  });
  nav.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => showProject(index + Number(button.dataset.step)));
  });
  dialog.querySelector('.ow-viewer-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('keydown', event => {
    if (activeProjects.length < 2 || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    showProject(index + (event.key === 'ArrowLeft' ? -1 : 1));
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    opener?.focus({ preventScroll: true });
    opener = null;
  });

  const template = document.querySelector('#work-sections-template');
  const previousRead = section.nextElementSibling;
  const previousYard = main.querySelector('.work-deep-blue');
  if (!template || !previousRead?.querySelector('img[src$="gallery_vinyl.jpg"]') || !previousYard) return;
  const [read, yard] = template.content.cloneNode(true).children;
  previousRead.replaceWith(read);
  previousYard.replaceWith(yard);

  const motion = matchMedia('(prefers-reduced-motion: reduce)');

  function autoplay(root, picture, interval, label, advance, showProgress = false) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'ow-playback';
    picture.append(button);
    let visible = !('IntersectionObserver' in window);
    let hovered = false;
    let paused = false;
    let timer;
    let progress;

    function sync() {
      const blocked = !visible || paused || motion.matches || document.hidden;
      root.classList.toggle('ow-motion-paused', blocked);
      button.hidden = motion.matches;
      button.textContent = paused ? '▶' : 'Ⅱ';
      button.setAttribute('aria-label', `${paused ? 'Play' : 'Pause'} ${label}`);
      clearTimeout(timer);
      progress?.cancel();
      const interacting = (hovered && !button.matches(':hover')) ||
        (root.contains(document.activeElement) && document.activeElement !== button);
      if (blocked || interacting) return;
      if (showProgress) {
        progress = root.animate([{ '--ow-yard-progress': '0' }, { '--ow-yard-progress': '1' }], interval);
      }
      timer = setTimeout(() => {
        advance();
        sync();
      }, interval);
    }

    button.addEventListener('click', () => {
      paused = !paused;
      sync();
    });
    button.addEventListener('pointerenter', sync);
    button.addEventListener('pointerleave', sync);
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
    document.addEventListener('visibilitychange', sync);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        sync();
      }, { threshold: .25 }).observe(picture);
    }
    sync();
  }

  const readRoot = read.querySelector('.ow-read');
  const controls = [...readRoot.querySelectorAll('.ow-chip, .ow-dot')];
  const popups = [...readRoot.querySelectorAll('.ow-pop')];
  let selected = 0;
  const readStatus = document.createElement('span');
  readStatus.className = 'ow-visually-hidden';
  readStatus.setAttribute('role', 'status');
  readRoot.append(readStatus);

  function select(position, announce = false) {
    selected = position;
    controls.forEach(control => {
      const active = Number(control.dataset.k) === selected;
      control.classList.toggle('is-on', active);
      control.setAttribute('aria-pressed', String(active));
    });
    popups.forEach((popup, current) => {
      popup.classList.toggle('is-on', current === selected);
      popup.setAttribute('aria-hidden', String(current !== selected));
    });
    if (announce) readStatus.textContent = [...popups[selected].children].map(part => part.textContent).join('. ');
  }
  controls.forEach(control => {
    const position = Number(control.dataset.k);
    control.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') select(position);
    });
    control.addEventListener('focus', () => select(position));
    control.addEventListener('click', () => select(position, true));
  });
  autoplay(readRoot, read.querySelector('.ow-shot'), 3200, 'photo hotspots', () => select((selected + 1) % popups.length));

  const yardShot = yard.querySelector('.ow-dst');
  const yardSteps = [...yard.querySelectorAll('.ow-ds')];
  const stepNumber = yardShot.querySelector('.ow-stn');
  const stepLabel = yardShot.querySelector('.ow-stt');
  const proposal = yardShot.querySelector('.ow-prop');
  let yardStep = 0;

  function showYardStep(position) {
    if (yardStep === position) return;
    yardStep = position;
    yardShot.dataset.k = position;
    yardSteps.forEach((step, index) => {
      const active = index === position;
      step.classList.toggle('is-on', active);
      step.setAttribute('aria-pressed', String(active));
    });
    stepNumber.textContent = position + 1;
    stepLabel.textContent = yardSteps[position].querySelector('.ow-dl').lastChild.textContent.trim();
    proposal.setAttribute('aria-hidden', String(position !== 2));
  }

  yardSteps.forEach((step, index) => {
    step.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') showYardStep(index);
    });
    step.addEventListener('focus', () => showYardStep(index));
    step.addEventListener('click', () => showYardStep(index));
  });
  autoplay(yard, yardShot, 4200, 'yard walkthrough', () => {
    showYardStep((yardStep + 1) % yardSteps.length);
  }, true);
})();
