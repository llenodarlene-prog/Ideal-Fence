/* Homepage material previews: one focused decision per card, with a full-card turn. */
(() => {
  const grid = document.querySelector('#main .home-materials .material-grid');
  if (!grid) return;
  const details = {
    'vinyl-fence': 'Vinyl can make a patio feel more private or give a front yard an open picket edge. Compare the exact panel height, style, grade changes and gate openings. Ask what support system and cleaning routine are included in the plan for your property.',
    'wood-fence': 'Wood brings natural character and several ways to shape the view, including close boards and overlapping patterns. Talk through the look from both sides, how the line follows the ground, where gates belong and what finish care you can plan over time.',
    'aluminum-fence': 'Aluminum defines the yard without blocking the landscape. Check picket spacing, the lower gap on slopes and the gates you will use each day. If it surrounds a pool, confirm the complete barrier and local requirements for your specific address.',
    'chain-link-fence': 'Chain-link is a practical way to enclose a usable space while keeping the view open. Compare mesh, height, coating and lower clearance, then plan corners and gate width around pets, people and equipment. Review the full framework in the written quote.',
    'privacy-fence': 'Privacy starts with the sightline you want to change. A patio may need a different screen from a full property edge. Compare solid vinyl and wood options at the same height and fence line, including the view from higher ground, gate access and ongoing care.'
  };
  [...grid.querySelectorAll(':scope > .material-card')].forEach(card => {
    const link = card.querySelector('.card-body a[href]');
    const href = link?.getAttribute('href');
    const slug = href?.split('/').filter(Boolean).at(-1);
    const title = card.querySelector('h3')?.textContent.trim();
    const img = card.querySelector('.card-image img');
    if (!href || !details[slug] || !title || !img) return;
    const front = document.createElement('div');
    front.className = 'flip-face flip-front';
    const image = img.cloneNode(true);
    const label = document.createElement('div');
    label.className = 'flip-front-label';
    const h3 = document.createElement('h3');
    h3.textContent = title;
    const hint = document.createElement('span');
    hint.className = 'flip-hint';
    hint.textContent = 'See why it fits ↻';
    label.append(h3, hint);
    front.append(image, label);
    const back = document.createElement('div');
    back.className = 'flip-face flip-back';
    const backTitle = document.createElement('h3');
    backTitle.textContent = title;
    const text = document.createElement('p');
    text.textContent = details[slug];
    const action = document.createElement('a');
    action.className = 'button button-yellow flip-cta';
    action.href = href;
    action.textContent = link.textContent.trim();
    const returnHint = document.createElement('span');
    returnHint.className = 'flip-return';
    returnHint.textContent = 'Turn to image ↻';
    back.append(backTitle, text, action, returnHint);
    const inner = document.createElement('div');
    inner.className = 'flip-inner';
    inner.append(front, back);
    card.replaceChildren(inner);
    card.className = 'material-card full-flip-card home-fence-flip';
    card.tabIndex = 0;
    card.setAttribute('role', 'group');
    card.setAttribute('aria-label', `${title} Press Enter for details`);
    card.setAttribute('aria-expanded', 'false');
    const toggle = () => {
      const open = card.classList.toggle('is-flipped');
      card.setAttribute('aria-expanded', String(open));
    };
    card.addEventListener('click', event => {
      if (!event.target.closest('a')) toggle();
    });
    card.addEventListener('keydown', event => {
      if (event.target !== card || !['Enter', ' '].includes(event.key)) return;
      event.preventDefault();
      toggle();
    });
  });
})();
