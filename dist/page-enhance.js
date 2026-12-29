/* Material, company and conversion pages in the review concept. */
(() => {
  const route = location.pathname.replace(/\/+$/, '/') || '/';
  const one = (s) => document.querySelector(s);
  const all = (s) => [...document.querySelectorAll(s)];
  const insert = (html, before, surface = '') => {
    const node = document.createElement('section');
    node.className = 'section page-module ' + surface;
    node.innerHTML = html;
    if (before) before.before(node); else one('main').append(node);
    return node;
  };
  const link = (href, label) => `<a class="text-link" href="${href}">${label}</a>`;
  const intro = (eyebrow, title, body) => `<div class="section-header"><div class="eyebrow">${eyebrow}</div><h2>${title}</h2><p>${body}</p></div>`;
  const card = (title, body) => `<article class="decision-card"><h3>${title}</h3><p>${body}</p></article>`;
  const faq = (items) => `<div class="accordion">${items.map(([q,a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`;
  const quote = one('main .quote-banner')?.closest('section');
  const meta = {
    '/fences/':['Fence Materials & Styles in Kokomo | Ideal Fence','Browse vinyl, wood, aluminum and chain-link by privacy, views, upkeep and gate needs in Kokomo and North Central Indiana.'],
    '/compare-fences/':['Compare Fence Materials in Kokomo | Ideal Fence','Compare vinyl, wood, aluminum and chain-link for privacy, open views and upkeep. Review the complete scope with Ideal Fence.'],
    '/resources/photo-gallery/':['Fence Project Photos | Ideal Fence Kokomo','See real fence photos from Ideal Fence and compare materials and styles for your own property.'],
    '/company/about-us/':['About Ideal Fence | Kokomo Fence Installers','Meet James and Monica and see a Kokomo vinyl installation, from steel foundation posts to finished panels.'],
    '/indiana-fence-company/':['North Central Indiana Fence Service Areas | Ideal Fence','Based in Kokomo, Ideal Fence serves 11 confirmed Indiana communities. Find your town and discuss the plan for your exact address.'],
    '/contact/':['Contact Ideal Fence in Kokomo | Request a Quote','Tell Ideal Fence about your yard, location and questions. Request a free quote before choosing a material.'],
    '/fences/privacy-fence/':['Privacy Fence Planning in Kokomo | Ideal Fence','Compare vinyl and wood privacy fencing by sightline, height, layout, gates and upkeep for your yard.'],
    '/fences/vinyl-fence/':['Vinyl Fence Installation in Kokomo | Ideal Fence','Compare vinyl privacy and picket styles, gate needs, care and proposed post supports with Ideal Fence.'],
    '/fences/wood-fence/':['Wood Fence Installation in Kokomo | Ideal Fence','Plan a wood fence around natural character, privacy, board layout, finish care and gate access.'],
    '/fences/aluminum-fence/':['Aluminum Fence Installation in Kokomo | Ideal Fence','Explore open-view aluminum fencing for yards and pools. Review picket spacing, gates and the full barrier plan.'],
    '/fences/chain-link-fence/':['Chain-Link Fence Installation in Kokomo | Ideal Fence','Compare chain-link mesh, finish, height and gates for an open yard boundary or dog enclosure.']
  };
  if (meta[route]) {
    document.title = meta[route][0];
    const description = one('meta[name="description"]');
    if (description) description.content = meta[route][1];
  }
  if (route !== '/') {
    const crumb = document.createElement('nav');
    crumb.className = 'breadcrumbs';
    crumb.setAttribute('aria-label','Breadcrumb');
    const parent = route.startsWith('/fences/') && route !== '/fences/' ? '<a href="/fences/">Fence Options</a><span aria-hidden="true">/</span>' : route.startsWith('/indiana-fence-company/') && route !== '/indiana-fence-company/' ? '<a href="/indiana-fence-company/">Service Area</a><span aria-hidden="true">/</span>' : '';
    crumb.innerHTML = '<a href="/">Home</a><span aria-hidden="true">/</span>' + parent + '<span aria-current="page">' + (one('.page-hero .eyebrow')?.textContent || 'Page') + '</span>';
    one('.page-hero .eyebrow')?.before(crumb);
  }

  if (route === '/fences/') {
    one('.page-hero p').textContent = 'An exposed patio needs a different answer from an open yard boundary. Compare privacy, appearance, care and access before choosing a material.';
    insert(`<div class="wrap">${intro('Start with the job','Which part of your yard needs to work better?','The need comes first. Material, height, openings and gates follow from it.')}
      <div class="decision-grid">${card('A patio that feels exposed','Solid vinyl panels or wood layouts may screen the view. Check the exact sightline and changes in grade.')}${card('A dog that needs room','Discuss the whole enclosure: height, openings, ground gaps and the gate latch.')}${card('A pool or open view','Aluminum or chain-link keeps sightlines open. A pool needs a complete barrier plan for your address.')}</div>
      <p class="module-next">${link('/fences/privacy-fence/','Plan a Privacy Fence')} ${link('/compare-fences/','Compare All Materials')}</p></div>`, one('main > .section'), 'surface-blue');
    insert(`<div class="wrap split" id="fence-gates"><div><div class="eyebrow">Single and double gates</div><h2>The gate should work every day.</h2><p class="lead">Think about the route from the house, the equipment that needs to pass and how each gate will move on your ground.</p><p>Ideal Fence builds single and double gates. Ask how its steel post foundation supports the proposed gate construction, opening, swing and latch. For a pool, review the complete barrier and gate requirements for your property.</p></div><div class="visual"><img src="/assets/foundation.jpg" alt="Steel foundation posts and brackets shown during an Ideal Fence installation" loading="lazy"></div></div>`, quote, 'surface-warm');
  }

  if (route === '/compare-fences/') {
    insert(`<div class="wrap">${intro('Begin with the outcome','A useful comparison starts with your yard.','These are starting points. A style within one material can change the view, care and finished look.')}
      <div class="decision-grid four">${card('More privacy','Compare solid vinyl panels with wood board layouts. Height and grade shape the sightline.')}${card('Natural character','Wood offers grain and finish choices, with ongoing care to plan.')}${card('An ornamental edge','Aluminum frames the yard while keeping views through its pickets.')}${card('A practical boundary','Chain-link outlines space with choices in mesh, finish and gates.')}</div></div>`, one('main > .section'), 'surface-blue');
    one('.comparison')?.setAttribute('aria-label','Compare fence materials by privacy, upkeep, appearance and tradeoffs');
    one('main .section-soft a[href="/contact/"]')?.remove();
  }

  if (route === '/resources/photo-gallery/') {
    one('.page-hero p').textContent = 'See how different fences look in actual yards. Use a photo to explain the view, style or gate detail you want for your own property.';
    const captions = [
      ['Vinyl privacy fencing','A solid panel can screen a seating area. Ask about the exact sightline and gate positions.'],
      ['Horizontal wood fencing','A natural boundary with a distinct board arrangement and a finish care plan.'],
      ['Wood fence near a pool','Use this view to discuss screening and the complete barrier requirements for your address.'],
      ['Wood fence and landscape','Look at how board spacing, height and ground shape the finished view.'],
      ['Open-view aluminum fencing','Pickets define the space while leaving the landscape visible. Review the full barrier plan.'],
      ['White vinyl yard fence','A yard view that can start a discussion about privacy, height and access.']
    ];
    all('.gallery-item').forEach((el,i) => { el.querySelector('h3').textContent=captions[i][0]; el.querySelector('p').textContent=captions[i][1]; });
    insert(`<div class="wrap split"><div><div class="eyebrow">From inspiration to a plan</div><h2>Which detail would you want in your yard?</h2><p class="lead">A photo helps start the conversation. Your own fence still needs a property-specific layout, gate plan and material choice.</p><p>Share a picture that catches your eye. Tell Ideal Fence what you would keep or change, then review the proposed details in writing.</p>${link('/compare-fences/','Compare the Materials')}</div><div class="visual"><img src="/assets/foundation.jpg" alt="Steel posts and brackets during a Kokomo vinyl fence installation" loading="lazy"></div></div>`, quote, 'surface-warm');
  }

  if (route === '/company/about-us/') {
    one('.page-hero .eyebrow').textContent = 'Meet Ideal Fence';
    one('.page-hero h1').textContent = 'Local people behind your fence plan.';
    one('.page-hero p').textContent = 'James and Monica help homeowners in Kokomo and North Central Indiana turn yard questions into a clear fence conversation. Ideal Fence has built fences since 2001.';
    const first = one('main > .section .split');
    first.querySelector('h2').textContent = 'Talk with people who know the work.';
    first.querySelector('.lead').textContent = 'Start with the part of the yard that is not working. The team can help you connect privacy, access and appearance to the right layout and material.';
    first.querySelectorAll('p')[1].textContent = 'James and Monica are Ideal Fence’s owner operators. Their Kokomo team can walk through your questions, the proposed installation details and what the written quote includes.';
    const proof = one('main .section-soft');
    proof.querySelector('h2').textContent = 'See the work beneath a finished fence.';
    proof.querySelector('.section-header p').textContent = 'This Kokomo vinyl installation shows steel foundation posts and brackets before white sleeves concealed them. Ask how the system proposed for your property will be built.';
    const claims = [
      ['The foundation','The Kokomo installation photos document galvanized steel posts and brackets before the vinyl was fitted.'],
      ['The finished appearance','White sleeves, rails and pickets create the final look over the supporting structure shown here.'],
      ['Your own scope','Post systems, gates, preparation and applicable warranty terms should be clear in your proposal.']
    ];
    all('.goal-card').forEach((el,i) => {el.querySelector('h3').textContent=claims[i][0];el.querySelector('p').textContent=claims[i][1];});
    one('main > .section .button[href="/contact/"]')?.remove();
  }

  if (route === '/indiana-fence-company/') {
    one('.page-hero p').textContent = 'Ideal Fence is based in Kokomo and serves 11 confirmed Indiana communities. Choose your town, then share the exact address and the problem you want the fence to solve.';
    const grid = one('.city-grid');
    all('.city-grid a').forEach(a => {a.removeAttribute('target');a.setAttribute('aria-label',a.querySelector('span')?.textContent.trim()+' fence planning guide');});
    if (grid) grid.insertAdjacentHTML('afterend','<p class="micro city-note">One Kokomo location serves the listed communities. Confirm the project address and scope with Ideal Fence.</p>');
  }

  if (route === '/contact/') {
    one('.page-hero p').textContent = 'Tell us where the fence would go and what you want the yard to do. You can begin before you know the material, height or full layout.';
    one('.form-panel h2').textContent = 'Start with your yard.';
    one('.form-panel .micro').textContent = 'Name, email and project city are enough to start this preview. The form does not send a request.';
    one('.form-panel button[type="submit"]').textContent = 'Preview Quote Request';
    const goal = one('#goal');
    if (goal) goal.options[0].textContent = 'Not sure yet — help me choose';
    const aside = one('.contact-aside');
    aside.querySelector('.eyebrow').textContent = 'Prefer a real conversation?';
    aside.querySelector('h2').textContent = 'Call the Kokomo team.';
    aside.querySelector('.fact-box + h3').textContent = 'A useful first note includes';
    const points = ['Your project city and the area you want to enclose','What feels wrong or unfinished in the yard today','Any photos, gate questions or existing fence details'];
    all('.contact-aside .feature-list li span').forEach((el,i)=>el.textContent=points[i]);
    insert(`<div class="wrap">${intro('What happens next','A clearer conversation starts with one real concern.','Share the problem, then compare the fence requirements for your property with Ideal Fence. The final layout and scope come from that discussion.')}
      <div class="decision-grid">${card('Tell us the yard problem','Privacy, pet space, pool planning or access gives the team a useful starting point.')}${card('Review possible options','Compare suitable materials, height, gates and upkeep for the same fence line.')}${card('Understand the proposal','Check the included preparation, posts, hardware and applicable warranty terms before deciding.')}</div></div>`, quote, 'surface-blue');
  }

  if (route === '/fences/privacy-fence/') {
    one('.page-hero .eyebrow').textContent = 'Privacy fencing · Kokomo area';
    one('.page-hero h1').textContent = 'Privacy Fence Planning in Kokomo';
    one('.page-hero p').textContent = 'Start with the place that feels exposed. Ideal Fence can help you compare vinyl and wood privacy styles, sightlines, grade changes and gate access.';
    insert(`<div class="wrap">${intro('Screen the right view','Privacy depends on where you stand.','A solid panel can block the view through it. Height, ground changes and an upstairs sightline may leave other views open.')}
      <div class="decision-grid">${card('From the patio','Look at the view from the seat or doorway you use most. Mark the specific area that needs screening.')}${card('Along the fence line','A slope or step in the yard changes how the top and bottom of the fence meet the ground.')}${card('At the gate','Choose access that works each day without leaving an unexpected gap in the screening plan.')}</div></div>`, one('main > .section'), 'surface-blue');
    insert(`<div class="wrap split"><div><div class="eyebrow">Two ways to shape the view</div><h2>Vinyl panels or wood boards?</h2><p class="lead">Both offer privacy styles, but they create different looks and care routines.</p><p>Vinyl offers solid panel options and occasional cleaning. Wood can use stockade, board-on-board or other arrangements. Discuss spacing, species and finish care before selecting the final design.</p><div class="module-next">${link('/fences/vinyl-fence/','Explore Vinyl Privacy Styles')} ${link('/fences/wood-fence/','Explore Wood Privacy Styles')}</div></div><div class="scope-list"><div><b>01</b><span>Mark the exact view to screen.</span></div><div><b>02</b><span>Compare panels, boards and upkeep.</span></div><div><b>03</b><span>Plan the grade and gates together.</span></div></div></div>`, quote, 'surface-warm');
    insert(`<div class="wrap split"><div>${intro('Privacy questions','What should you ask before choosing?','A useful quote identifies the views to screen and the full installed fence.')}</div>${faq([['Will a privacy fence block a neighbor’s upstairs view?','A fence may screen the patio at ground level without blocking an upstairs view. Walk the exact sightline and check permitted height before choosing.'],['Is vinyl or wood better for privacy?','Both can offer privacy styles. Compare the actual panel or board arrangement, height, grade and upkeep for your yard.'],['Can I add a gate to a privacy fence?','Yes. Plan the opening, gate support and latch with the complete layout so daily access still works.']])}</div>`, quote, 'surface-blue');
  }

  const material = {
    '/fences/vinyl-fence/': {
      name:'vinyl', photo:'vinyl.jpg', alt:'White vinyl privacy fence around a green yard',
      problem:'A patio that needs privacy or a clean picket border',
      answer:'Vinyl can create a solid screen or a more open picket edge. The panel style, height, ground and gates determine the finished view.',
      feeling:'You want to feel at ease using the space without wondering who can see in.',
      result:'A backyard that feels more comfortable to use every day.',
      choices:[['Solid privacy panels','Screen the view through the panel. Check the actual sightline, height and any step in the yard.'],['Open picket styles','Define the boundary while keeping more of the landscape visible. Compare spacing and available heights.'],['Construction and gates','Ask how the proposed post supports, gate frame and hardware fit the layout. The Kokomo installation shows one documented steel foundation system.']],
      care:'Clean the selected product as advised and check gate hardware periodically. Review the manufacturer and workmanship terms in writing.',
      cost:'Length, height, style, corners, grade, removal, post system and gates affect the installed scope.',
      questions:[['Is vinyl always a privacy fence?','No. Solid panels provide screening, while picket styles leave an open view. Choose the actual style around the sightline you want.'],['How is the vinyl fence supported?','The Kokomo project photos show galvanized steel foundation posts beneath vinyl sleeves. Ask which post system is proposed for your property.']]
    },
    '/fences/wood-fence/': {
      name:'wood', photo:'wood.jpg', alt:'Wood fence with natural boards in a residential yard',
      problem:'A more private yard with natural texture',
      answer:'Wood offers board layouts that can screen a patio or leave a partial view. Species, board spacing and finish care shape the choice.',
      feeling:'You want a space that feels like your own, with a look that belongs beside your home.',
      result:'A yard that feels warmer and more inviting to spend time in.',
      choices:[['Stockade privacy','Closely placed boards screen a view through the fence. Check the layout from both sides.'],['Board-on-board or partial privacy','Overlapping or spaced boards change the sightline and the appearance. Ask about the available design.'],['Support and finish','Discuss the selected posts, gates, species and whether staining or sealing is included in the written scope.']],
      care:'Wood changes with weather. Ask for a care plan that covers cleaning, finish review, boards, posts and gates.',
      cost:'Species, board layout, height, finish, ground changes, post support and gates shape the proposal.',
      questions:[['Can a wood fence make my patio more private?','Yes. The board arrangement, height and exact sightline determine how much it screens. An upstairs view may still remain.'],['Does a wood fence need staining?','Wood needs a care plan suited to its exposure and finish. Ask what preparation, staining or sealing services are available and included.']]
    },
    '/fences/aluminum-fence/': {
      name:'aluminum', photo:'aluminum.jpg', alt:'Black ornamental aluminum fence beside a pool',
      problem:'A defined yard or pool area without losing the view',
      answer:'Ornamental aluminum uses open pickets to frame the property. Height, spacing, grade and gates decide how the boundary works.',
      feeling:'You want a clear edge to the space without closing off the landscape you enjoy.',
      result:'An outdoor area that feels connected to the view.',
      choices:[['Open yard boundary','Keep planting and the landscape visible while defining where the space begins and ends.'],['Pool area planning','Review the complete barrier, including height, openings, climbable features and self-closing, self-latching gate details for your address.'],['Style and finish','Compare top profiles, rail layout, powder-coated finish and available heights with the team.']],
      care:'Clean the finish as directed and check coating, fasteners and gate hardware. Confirm the selected manufacturer terms.',
      cost:'Style, height, picket spacing, corners, grade and the gate and barrier configuration affect the scope.',
      questions:[['Does an aluminum fence provide privacy?','Its open pickets usually preserve the view. If screening neighbors is the main goal, compare solid vinyl or wood styles.'],['Can aluminum be used for a pool fence?','It can be part of a pool barrier. The complete design and gate hardware must be checked against requirements for the property.']]
    },
    '/fences/chain-link-fence/': {
      name:'chain-link', photo:'chainlink.jpg', alt:'Chain-link fence around a yard',
      problem:'A practical enclosure that keeps the view open',
      answer:'Chain-link can outline a yard without screening it. Mesh, finish, height, bottom gaps and gate details decide its everyday use.',
      feeling:'You want to use the yard with more confidence while keeping an eye on what is happening around it.',
      result:'More freedom to use the space in your daily routine.',
      choices:[['Galvanized or dark-coated finish','Compare the appearance and ask which mesh, posts, rails and gate frames share the selected finish.'],['Dogs and ground gaps','Discuss your dog’s size and behavior. Mesh openings, height, bottom clearance and latches work together.'],['Access for equipment','Ideal Fence builds single and double gates. Check the required width, swing, grade and steel post foundation proposed for your opening.']],
      care:'Check mesh, coating, connections, tensioning and gate hardware. Follow care guidance for the selected product.',
      cost:'Wire and mesh specifications, finish, height, corners, site conditions and gates affect the installed price.',
      questions:[['Will chain-link give my yard privacy?','Standard mesh keeps the view open. Compare solid wood or vinyl if visual screening is your priority.'],['Can chain-link work for a dog?','It can form an open enclosure. The dog’s size and habits determine which height, mesh, ground clearance and latch details to discuss.']]
    }
  }[route];
  if (material) {
    one('.page-hero .eyebrow').textContent = material.name + ' fencing · Kokomo area';
    const first = one('main > .section');
    insert(`<div class="wrap split"><div><div class="eyebrow">The homeowner need</div><h2>What would this fence change for you?</h2><p class="lead">${material.answer}</p><p>Ideal Fence can help you connect the look you want with your property’s layout, access and the written installation scope.</p>${link('/compare-fences/','Compare Other Fence Materials')}</div><div class="problem-flow" aria-label="From yard problem to everyday experience"><div><span>01 · Outside</span><p>${material.problem}.</p></div><div><span>02 · Inside</span><p>${material.feeling}</p></div><div><span>03 · Everyday life</span><p>${material.result}</p></div></div></div>`, first, 'surface-blue');
    insert(`<div class="wrap">${intro('Choose the details','What changes the way this fence works?','Begin with the problem outside, then compare the actual configuration proposed for your yard.')}
      <div class="decision-grid">${material.choices.map(c=>card(c[0],c[1])).join('')}</div></div>`, quote, 'surface-warm');
    insert(`<div class="wrap split"><div><div class="eyebrow">Beyond the sample</div><h2>Care and cost belong in the same conversation.</h2><p class="lead">${material.care}</p><p>${material.cost} Ask for these details in the proposal rather than relying on a general price per foot.</p>${link('/contact/','Request a Free Quote')}</div><div class="scope-list"><div><b>01</b><span>Confirm the fence line, height and grade.</span></div><div><b>02</b><span>Agree on gates, supports and hardware.</span></div><div><b>03</b><span>Review care and applicable warranty terms.</span></div></div></div>`, quote, 'surface-blue');
    const existingFaq = all('main .section-soft .accordion').at(-1);
    if (existingFaq) existingFaq.innerHTML = material.questions.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('');
    if (existingFaq && quote) quote.before(existingFaq.closest('section'));
  }
})();
