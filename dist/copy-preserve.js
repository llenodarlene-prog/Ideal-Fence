/* Content mapping for the UI concept. The visible copy below follows the current Ideal Fence site (checked 2 Dec 2026). */
const q = (s) => document.querySelector(s);
const qa = (s) => [...document.querySelectorAll(s)];
const set = (s, t) => { const el = q(s); if (el) el.textContent = t; };
const setAll = (s, a) => qa(s).forEach((el, i) => { if (a[i] !== undefined) el.textContent = a[i]; });
const icon = (name) => '<img class="tabler-icon" src="/assets/icons/' + name + '.svg" alt="" aria-hidden="true">';

// The site uses one primary action. Other routes remain available as contextual links.
qa('a[href="/contact/"].button, a.nav-cta').forEach((el) => el.textContent = 'Request a Free Quote');
set('.footer .footer-grid>div:first-child p', 'Ideal Fence LLC · Kokomo, Indiana');

if (path === '/') {
  set('.hero-copy .eyebrow', 'Building Fences Since 2001 · Kokomo & North Central Indiana');
  set('.hero h1', 'Fence Installation in Kokomo & North Central Indiana');
  set('.hero-copy > p', 'An exposed patio, a dog that needs room, or a pool boundary still to plan: each calls for a different fence. Ideal Fence helps homeowners in Kokomo and North Central Indiana choose vinyl, wood, aluminum or chain-link around what their yard needs to do.');
  q('.hero-proof')?.remove();
  const guide = q('.hero .button-ghost');
  if (guide) { guide.textContent = 'Explore the Fence Decision Guide'; guide.href = '#choice-panel'; }
  q('.choice-panel').id = 'choice-panel';
  q('.hero-photo .photo-caption')?.remove();
  set('.choice-head h2', 'What is happening in your yard?');
  set('.choice-head span', 'The problem shapes the fence requirements. Start here.');
  const labels = ['A little more privacy', 'Room for your dog', 'A pool boundary plan', 'An open view'];
  const icons = ['fence','paw','pool','eye'];
  qa('.choice-tab').forEach((el, i) => {
    el.innerHTML = icon(icons[i]) + '<span>' + labels[i] + '</span>';
  });
  const goalCopy = {
    privacy: ['The patio feels exposed.', 'Look at the sightlines where you sit. Height, solid or partial panels and changes in grade all affect privacy.', 'Explore Privacy Fences'],
    pets: ['Your dog needs a dependable boundary.', 'Your dog’s size and habits shape fence height, bottom gaps, openings and gate latches.', 'Explore Fence Options'],
    pool: ['The pool needs a complete boundary.', 'Requirements for your property shape the barrier, gate hardware and access. Confirm the full plan before choosing a style.', 'Compare Materials'],
    view: ['You want a boundary without losing the view.', 'Aluminum or chain-link can keep sightlines open. Spacing, gate access and pet needs shape the rest.', 'Compare Materials']
  };
  function updateGoal(key) {
    const c = goalCopy[key], panel = q('#choice-result');
    if (!panel || !c) return;
    panel.querySelector('h3').textContent = c[0];
    panel.querySelector('p').textContent = c[1];
    panel.querySelector('a').textContent = c[2];
  }
  updateGoal('privacy');
  qa('.choice-tab').forEach((el) => el.addEventListener('click', () => updateGoal(el.dataset.goal)));

  const sections = qa('main > section.section');
  const plan = sections[0], repeatedGoals = sections[1], material = sections[2], owner = sections[3], process = sections[4], last = sections[5];
  if (plan) {
    plan.querySelector('.eyebrow').textContent = 'Start with what is happening outside';
    plan.querySelector('h2').textContent = 'The yard problem shapes the fence plan.';
    plan.querySelector('.lead').textContent = 'A neighbor’s view into the patio, a dog that needs room to play, or a pool boundary still to finish each calls for a different answer. Starting with the problem helps determine the right height, openings, gates and material for your property.';
    const points = plan.querySelectorAll('.feature-list li');
    const copy = [
      ['A patio that feels exposed.', 'Look at sightlines from the places you use most. Solid or partial screening, height and grade determine how much privacy you gain.'],
      ['A dog that needs room.', 'Your dog’s size and habits affect height, bottom gaps, openings and gate latches. Plan the whole enclosure, not just the panels.'],
      ['A pool or yard with access questions.', 'Plan the complete boundary and everyday routes, including gate position, hardware, grade and requirements for your address.']
    ];
    points.forEach((li, i) => { li.querySelector('strong').textContent = copy[i][0]; li.querySelector('span').textContent = copy[i][1]; });
    plan.querySelector('.button').textContent = 'Compare materials';
  }
  // The selector already lets people explore their goal; a second goal-card grid repeated the same decision.
  if (repeatedGoals) repeatedGoals.remove();
  if (material) {
    material.querySelector('.eyebrow').textContent = 'Find your fit';
    material.querySelector('h2').textContent = 'Compare Vinyl, Wood, Aluminum and Chain-Link Fencing';
    material.querySelector('.section-header p').textContent = 'Start with the view and privacy you want. Then weigh everyday care, gates and the full installation scope before you choose a material.';
    // Each material card already leads to its own page. Avoid a competing button beneath the grid.
    material.querySelector('.material-grid + p')?.remove();
  }
  if (owner) {
    owner.classList.add('section-owner-home');
    owner.querySelector('.eyebrow').textContent = 'Meet the people behind Ideal Fence';
    owner.querySelector('h2').textContent = 'You can start with a question. We will start with your yard.';
    owner.querySelector('.lead').textContent = 'It is hard to choose a fence when you are still working out what the yard needs. You do not have to arrive with a material picked or a perfect plan drawn.';
    owner.querySelectorAll('p')[1].textContent = 'James and Monica are Ideal Fence’s owner operators in Kokomo. Show them the view you want screened, where the dog needs room or the gate that has to work every day. Together, you can talk through practical options and a clear written scope.';
    owner.querySelector('.button').textContent = 'Get to Know Ideal';
  }
  if (process) {
    process.querySelector('.eyebrow').textContent = 'A clear way forward';
    process.querySelector('h2').textContent = 'Three steps from questions to a fence plan.';
    const h = ['Tell us about your yard.','Review your options and quote.','Plan the installation.'];
    const p = [
      'Share your address, the area you want to enclose and photos of the ground. Tell us where you need privacy, an open view or gate access. A rough idea is enough to begin.',
      'Review material and height options for the same layout. Ask what the written quote includes for posts, gates, site preparation, removal and warranty terms.',
      'After you approve the scope, confirm timing, access and preparation. Ask who will handle approvals and required utility locating before installation begins.'
    ];
    qa('.mini-step').forEach((el,i) => { el.querySelector('h3').textContent=h[i]; el.querySelector('p').textContent=p[i]; });
  }
  if (last) {
    last.querySelector('h2').textContent = 'Your yard should feel like yours.';
    last.querySelector('p').textContent = 'The goal is more than a line around the property. It is room to sit outside, let the dog out and enjoy time together with greater peace of mind. Tell us what would make everyday life better, and we will help plan the fence around it.';
  }
  const proof = document.createElement('section');
  proof.className = 'section section-proof';
  proof.innerHTML = '<div class="wrap split"><div class="visual">' +
    '<img src="/assets/foundation.jpg" alt="Galvanized steel fence posts and mounted brackets before vinyl sleeves are installed" loading="lazy">' +
    '<span class="visual-label">The Kokomo vinyl installation</span></div><div><div class="eyebrow">See the work behind the fence</div>' +
    '<h2>Steel Foundation Posts Behind Your Vinyl Fence</h2>' +
    '<p class="lead">There’s more inside a vinyl post than meets the eye. Explore how the galvanized steel, red brackets, vinyl sleeves, rails and interlocking pickets fit together in this post system.</p>' +
    '<p>Our Kokomo installation photos show heavy-wall galvanized steel foundation posts and brackets before white vinyl sleeves covered the steel. The post system and gate supports are worth asking about in your own proposal; the right details depend on the product and property.</p>' +
    '<a class="text-link" href="/company/about-us/">See the Kokomo Installation</a></div></div>';
  if (owner) owner.before(proof);
}

// Current material descriptions, displayed in the new visual browse layout.
setAll('.material-card .card-body p', [
  'From a private backyard to an open picket border, find your clean, classic look.',
  'Natural texture, character and room to make it yours.',
  'Define your space while keeping the view you love.',
  'A straightforward boundary for the spaces you use every day.'
]);
setAll('.material-card .tag', ['Privacy or picket styles','Full or partial privacy','Open views','Open views']);
setAll('.material-card h3', ['Vinyl fencing','Cedar & wood','Ornamental aluminum','Chain-link fencing']);

if (path === '/fences/') {
  set('.page-hero h1','Compare Fence Materials for Your Kokomo Yard');
  set('.page-hero p','Start with the way you want to use your space. Then explore the materials that can help you get there.');
  set('.intro-band p','See them side by side, or let your priorities guide you.');
  set('.section-header h2','Fence materials and styles');
  set('.section-header p','Ideal Fence is a Kokomo fence company serving North Central Indiana. We help homeowners connect their reasons for building a fence with the materials, installation details and gates that make the plan work.');
  const split = q('main .section-soft .split');
  if (split) {
    split.querySelector('.eyebrow').textContent='Choose the job before the look';
    split.querySelector('h2').textContent='What do you need your fence to do?';
    split.querySelector('.lead').textContent='Start with the places you use most: a patio table, a deck, the kitchen window or a garden. A solid vinyl privacy fence screens through the panel, while wood offers stockade, board-on-board and other arrangements with different sightlines. Height and changes in ground level matter as much as the material.';
  }
}

if (path === '/compare-fences/') {
  set('.page-hero h1','Compare Vinyl, Wood, Aluminum & Chain-Link Fences');
  set('.page-hero p','Compare the everyday experience. Your final design and cost depend on your property, layout and gates.');
  set('.section-header h2','Compare the everyday experience.');
  set('.section-header p','Compare vinyl, wood, aluminum and chain-link by privacy, upkeep, appearance and tradeoffs.');
  const values = [
    ['Privacy','Privacy or picket styles','Full or partial privacy','Open views','Open views'],
    ['Upkeep','Occasional cleaning','Regular care & finish review','Cleaning & hardware checks','Mesh, coating & hardware checks'],
    ['Appearance','Clean & consistent','Warm & natural','Classic & open','Practical & open'],
    ['Tradeoff','Solid panels screen the view; picket styles keep it open.','Wood changes as it weathers. Plan for ongoing care.','Open pickets do not screen neighbors.','Standard chain-link does not provide visual privacy.']
  ];
  qa('.comparison tbody tr').forEach((tr,i) => [...tr.cells].forEach((td,j) => td.textContent=values[i][j]));
  set('.compare-note','Exact species and product specifications are confirmed with Ideal. Project cost is confirmed after a property and scope review.');
  const split=q('main .section-soft .split');
  if(split){
    split.querySelector('h2').textContent='Compare the whole fence installation.';
    split.querySelector('.lead').textContent='A material sample tells you about appearance. Your proposal should also describe the fence line, height, post system, gates and work needed to prepare the site. Those details explain why two fence installation estimates can differ even when the material names match.';
  }
  set('.accordion + p','');
  setAll('.accordion summary', ['Which fences need less maintenance?','Can different fence styles work on one property?','Can I get an estimate before choosing a material?']);
  setAll('.accordion details p', [
    'Vinyl, aluminum and coated chain-link do not have the same staining routine as wood. They still need suitable cleaning and periodic checks of posts, panels and gate hardware. Wood allows a natural appearance and finish choices, with a care plan for exposure to sun and moisture.',
    'Discuss where screening is needed and where you want an open view. A layout may have different priorities along the street, patio and rear boundary. Transitions, height changes, gates and any approval requirements need to be resolved as one plan.',
    'Yes. Bring your goals and ask to compare practical options for the same layout. A rough sketch, photos and a list of gate openings help make those comparisons useful.'
  ]);
}

if (path === '/resources/photo-gallery/') {
  set('.page-hero h1','Fence Project Photos');
  set('.page-hero p','Browse Our Recent Fencing Project Photos for Inspiration');
  set('.section-header h2','Browse by material.');
  set('.section-header p','Explore aluminum, vinyl and wood fence installations. Use the filters to see how different styles work in a yard.');
}

if (path === '/company/about-us/') {
  set('.page-hero .eyebrow','The foundation of an Ideal Fence');
  set('.page-hero h1','Why Ideal Fence: Our Kokomo Installation Process');
  set('.page-hero p','Follow our white vinyl fence installation in Kokomo, Indiana, from the steel foundation posts and exposed brackets to the white post sleeves, bottom rails and completed fence.');
  const first=q('main .section .split');
  if(first){
    first.querySelector('.eyebrow').textContent='Built for you. Rooted locally.';
    first.querySelector('h2').textContent='Good people. Thoughtful fence work.';
    first.querySelector('.lead').textContent='Ideal Fence has served the Kokomo area since 2001. Your property deserves a practical plan and clear communication.';
    first.querySelectorAll('p')[1].textContent='James and Monica are the owner operators behind the business. Start a conversation with our team about how you want to use your property, the look you prefer and the questions you need answered before making a decision.';
  }
  const second=q('main .section-soft');
  if(second){
    second.querySelector('h2').textContent='The post foundation behind each material';
    second.querySelector('.section-header p').textContent='The photos show the construction beneath the finished panels. Use this example to ask about the post system and gate supports proposed for your own project.';
    setAll('.goal-card h3',['Wood, vinyl and chain-link','Aluminum','Ask what is behind your fence']);
    setAll('.goal-card p',[
      'Ideal Fence uses heavy-wall galvanized steel posts driven 4 feet into the ground for wood, vinyl and chain-link fences.',
      'For aluminum fences, Ideal Fence uses heavy-wall aluminum I-beam posts driven 3 feet into the ground.',
      'We’ll explain the post system and installation plan for your chosen material and property.'
    ]);
    qa('.goal-card .symbol').forEach((el,i)=>el.innerHTML=icon(['hammer','ruler','fence'][i]));
  }
  const imgEl=q('main .section-soft .goal-grid');
  if(imgEl){
    const proof=document.createElement('div');
    proof.className='proof-image';
    proof.innerHTML='<img src="/assets/foundation.jpg" alt="Steel posts and brackets along a Kokomo fence line before the vinyl sleeves are fitted" loading="lazy">';
    imgEl.after(proof);
  }
}

if (path === '/indiana-fence-company/') {
  set('.page-hero .eyebrow','Based in Kokomo. Building fences since 2001.');
  set('.page-hero h1','Fence Installation Across North Central Indiana');
  set('.page-hero p','Ideal Fence serves Kokomo and 11 surrounding Indiana communities. Find your town, compare fence materials and bring your backyard ideas into focus. Start with privacy, pets, a pool or an open view, then plan the layout and gates around your property.');
  const first=q('main .section .split');
  if(first){
    first.querySelector('.eyebrow').textContent='Our home base';
    first.querySelector('h2').textContent='Find your community.';
    first.querySelector('.lead').textContent='Select your town to find its fence planning guide. Have a nearby address in mind? Check the location with our team.';
    first.querySelectorAll('p')[1].textContent='Each town’s guide brings together fence options, preparation questions and local planning resources. Our Kokomo team can help you connect those ideas with a project at your address.';
  }
  set('.page-hero p','Ideal Fence serves Kokomo and ten surrounding communities from one Kokomo location. Use a town guide to plan your fence, then share the exact project address.');
  set('main .section-soft .section-header h2','Fence Guides for 11 Indiana Communities');
  set('main .section-soft .section-header p','Choose your community for help with the layout, gates, materials and property questions that shape a useful fence plan. Bring your exact address into the conversation.');
  const gbpNote=q('main .fact-box .micro');
  if(gbpNote)gbpNote.remove();
}

if (path === '/contact/') {
  set('.page-hero .eyebrow','Let’s talk about your yard');
  set('.page-hero h1','Contact Ideal Fence in Kokomo, Indiana');
  set('.page-hero p','Tell us what you have in mind. We’ll help you work through your fence options and questions.');
  set('.form-panel h2','How can we help?');
  const intro=q('.form-panel .micro');
  if(intro)intro.textContent='Tell us how to reach you and where you’re planning your project. This prototype form does not send submissions.';
  set('.contact-aside .eyebrow','Reach the team');
  set('.contact-aside h2','A local conversation.');
  set('.contact-aside .fact-box h3','Our home base');
  set('.contact-aside .fact-box + h3','Want to set aside some time?');
  setAll('.contact-aside .feature-list li span',[
    'Book an appointment to discuss your plans.',
    'Compare fence materials and plan gate access.',
    'Work through the next steps for your project.'
  ]);
  const sourceNote=q('.contact-aside > .micro');
  if(sourceNote)sourceNote.remove();
}

const materialSource={
  '/fences/vinyl-fence/':{
    title:'Vinyl Fence Installation in Kokomo',
    intro:'Make space for a private backyard, a welcoming picket border or a more open boundary. Ideal Fence installs vinyl fencing in Kokomo and North Central Indiana. Compare the look you want with the layout, gates and care your yard needs, then build a plan with our team.',
    heading:'Find the right vinyl fence style for your yard.',
    body:'Vinyl fencing is also called PVC fencing. The panel layout changes how much you see through the fence and how it frames your property. Use these differences to start your conversation about style, height and color.',
    care:'Occasional cleaning'
  },
  '/fences/wood-fence/':{
    title:'Wood & Cedar Fence Installation in Kokomo',
    intro:'Natural grain, a private backyard and a fence that suits your home. Ideal Fence helps customers in Kokomo and North Central Indiana plan wood fencing around the look they want, the way they use their yard and the care they are ready to give it.',
    heading:'Compare cedar privacy and picket fence styles.',
    body:'The arrangement of the boards changes the fence’s appearance and the view through it. Compare these common layouts, then discuss the wood species, dimensions and current style options for your project.',
    care:'Regular care & finish review'
  },
  '/fences/aluminum-fence/':{
    title:'Ornamental Aluminum Fence Installation in Kokomo',
    intro:'Frame your property while keeping the view open. Ideal Fence installs ornamental aluminum fencing in Kokomo and North Central Indiana. Explore the look of black aluminum pickets, compare spacing and rail details, and plan the gates and layout around your home, garden or pool area.',
    heading:'Compare ornamental aluminum fence heights and details.',
    body:'Ornamental aluminum fencing uses posts, horizontal rails and vertical pickets to define a boundary. Small differences in the top, rail arrangement and picket spacing change both its appearance and the openings in the fence.',
    care:'Cleaning & hardware checks'
  },
  '/fences/chain-link-fence/':{
    title:'Chain-Link Fence Installation in Kokomo',
    intro:'Keep an open view while giving your yard a clear boundary. Ideal Fence installs chain-link fencing in Kokomo and North Central Indiana. Plan the mesh, finish, height and gate openings around the space you use, whether you are outlining a backyard or discussing an enclosure for a dog.',
    heading:'Compare the finish, mesh and fence layout.',
    body:'Chain-link fencing uses woven wire mesh supported by posts and connected components. The selected finish, mesh openings and gate arrangement make a difference to the finished fence.',
    care:'Mesh, coating & hardware checks'
  }
};
if(materialSource[path]){
  const c=materialSource[path], split=q('main .section .split');
  set('.page-hero h1',c.title);set('.page-hero p',c.intro);
  if(split){
    split.querySelector('h2').textContent=c.heading;
    split.querySelector('.lead').textContent=c.body;
    split.querySelectorAll('p')[1].textContent={
      '/fences/vinyl-fence/':'Consider solid privacy panels or a more open picket layout. Ask how height, grade changes, post supports and gates will work on your property.',
      '/fences/wood-fence/':'Look at board spacing and the view from both sides. Ask about the wood species, finish care, post supports and gates in the written proposal.',
      '/fences/aluminum-fence/':'Check picket spacing, grade, gate hardware and the views you want to keep. For a pool, confirm the complete barrier requirements for your address.',
      '/fences/chain-link-fence/':'Compare mesh openings, coating, bottom clearance and gate width. The layout should suit the space, access needs and any pets using the yard.'
    }[path];
    split.querySelector('.fact-box p').textContent=c.care;
  }
}

const materialQuestions={
  '/fences/vinyl-fence/':[
    ['Can vinyl fencing give my yard privacy?','Yes. Solid vinyl panels can screen a yard or seating area; picket styles keep the view more open. The height and grade along your fence line still matter.'],
    ['What care does a vinyl fence need?','Plan for occasional cleaning and checks of posts and gate hardware. Review the selected product and its warranty terms with Ideal.']
  ],
  '/fences/wood-fence/':[
    ['How much privacy can a wood fence provide?','Board layout and spacing change the view through a wood fence. Compare stockade, board-on-board and other options with the height and sightline you need.'],
    ['What upkeep should I plan for?','Wood needs a finish and care plan suited to its exposure. Ask about cleaning, staining or sealing, and inspect boards, posts and gates over time.']
  ],
  '/fences/aluminum-fence/':[
    ['Will an aluminum fence block the view?','Ornamental aluminum usually defines a boundary while leaving the view open. Compare picket spacing, rail details and the fence height for your layout.'],
    ['Can aluminum fencing be used around a pool?','It may be part of a pool barrier. The complete design, including height, openings, gate hardware and access, must meet requirements for your property.']
  ],
  '/fences/chain-link-fence/':[
    ['Is chain-link a good choice for a dog enclosure?','It can provide an open enclosure. Discuss mesh size, height, bottom clearance and gate latches around your dog’s size and habits.'],
    ['Does chain-link provide privacy?','Standard chain-link keeps the view open. If screening is your goal, compare privacy styles in vinyl or wood with Ideal.']
  ]
};
if(materialQuestions[path]){
  const questions=document.createElement('section');
  questions.className='section section-soft';
  questions.innerHTML='<div class="wrap split"><div><div class="eyebrow">Questions about this material</div><h2>What to ask before choosing.</h2><p>Use these starting points to discuss the style and installation that fit your yard.</p></div><div class="accordion">'+
    materialQuestions[path].map(([question,answer])=>'<details><summary>'+question+'</summary><p>'+answer+'</p></details>').join('')+'</div></div>';
  q('main .quote-banner')?.closest('section')?.before(questions);
}

if(path === '/fences/privacy-fence/'){
  set('.page-hero h1','Backyard privacy and a quieter view');
  set('.page-hero p','Start with the places you use most: a patio table, a deck, the kitchen window or a garden. A solid vinyl privacy fence screens through the panel, while wood offers stockade, board-on-board and other arrangements with different sightlines.');
}

const pageTitles={
  '/':'Fence Installation in Kokomo & North Central Indiana',
  '/fences/':'Compare Fence Materials for Your Kokomo Yard',
  '/compare-fences/':'Compare Vinyl, Wood, Aluminum & Chain-Link Fences',
  '/resources/photo-gallery/':'Fence Project Photos',
  '/company/about-us/':'Why Ideal Fence: Our Kokomo Installation Process',
  '/indiana-fence-company/':'Fence Installation Across North Central Indiana',
  '/contact/':'Contact Ideal Fence in Kokomo, Indiana'
};
if(pageTitles[path] || materialSource[path]?.title) document.title=(pageTitles[path] || materialSource[path].title)+' | Ideal Fence Mockup';

// Give each decision stage a distinct visual setting without changing the client's message.
const sections=qa('main > section.section');
if(path==='/'){
  sections[0]?.classList.add('section-blue-tint');
  sections[1]?.classList.add('section-warm');
  q('.section-proof')?.classList.add('section-ink');
  sections[3]?.classList.add('section-blue-tint');
  sections[4]?.classList.add('section-warm');
  const materialSection=sections[1];
  const comparison=document.createElement('section');
  comparison.className='section section-comparison-home';
  comparison.innerHTML=`<div class="wrap comparison-layout"><div class="comparison-intro"><div class="eyebrow light">A clearer choice</div><h2>Which fence fits the way you use your yard?</h2><p>Compare privacy, views and care before settling on a material. Style, height, gates and the installation scope still shape the final plan.</p><a class="button button-yellow" href="/compare-fences/">Explore the full comparison</a></div><div class="comparison-panel"><div class="table-scroll"><table class="comparison" aria-label="Fence material comparison"><thead><tr><th scope="col">Material</th><th scope="col">The view</th><th scope="col">Care to plan</th></tr></thead><tbody><tr><th scope="row">Vinyl</th><td>Privacy or picket styles</td><td>Occasional cleaning</td></tr><tr><th scope="row">Wood</th><td>Full or partial privacy</td><td>Regular care and finish review</td></tr><tr><th scope="row">Aluminum</th><td>Open view</td><td>Cleaning and hardware checks</td></tr><tr><th scope="row">Chain-link</th><td>Open view</td><td>Mesh, coating and hardware checks</td></tr></tbody></table></div><p class="comparison-footnote">A pool boundary needs a complete fence and gate plan checked against the requirements for your property.</p></div></div>`;
  comparison.querySelector('.comparison-intro p').textContent='Need screening for a patio, a place for the dog or a boundary that leaves the landscape in view? Start with that job. These are starting points; height, gates, ground changes and the written scope decide the final fit.';
  materialSection?.after(comparison);
  const processSection=sections[4];
  processSection?.classList.add('section-process-home');
  const faqSection=document.createElement('section');
  faqSection.className='section section-faq-home';
  faqSection.innerHTML=`<div class="wrap faq-layout"><div><div class="eyebrow">Questions from the yard</div><h2>Good questions make the next step clearer.</h2><p>Start with the property and what you need the fence to do. Ideal Fence serves Kokomo and North Central Indiana.</p><a class="text-link" href="/indiana-fence-company/">Explore the service area</a></div><div class="accordion"><details><summary>Can I ask for a quote before choosing a material?</summary><p>Yes. Share your address, goals, photos and ideas for gates or an existing fence. Compare practical options for the same layout with the team.</p></details><details><summary>What should I compare besides the fence panels?</summary><p>Review the fence line, height, post system, gates, site preparation, upkeep and applicable warranty terms in the proposal.</p></details><details><summary>Does Ideal Fence serve my Indiana address?</summary><p>Ideal Fence is based in Kokomo and serves 11 confirmed communities across North Central Indiana. Share your exact project address so the team can confirm availability.</p></details></div></div>`;
  faqSection.querySelector('h2').textContent='Fence questions, answered clearly.';
  faqSection.querySelector('.faq-layout > div > p').textContent='Use these answers to prepare for a conversation about your own property.';
  faqSection.querySelector('.accordion').innerHTML=[
    ['Which fence material is right for my yard?','It depends on the job. Vinyl and wood offer privacy styles; aluminum and chain-link keep the view open. Compare the specific layout, care and gate needs before choosing.'],
    ['What affects the cost of fence installation?','Length is a starting point. Material, height, corners, slopes, gates, removal and site access can change the work. Compare written quotes for the same layout and scope.'],
    ['Do I need a permit or HOA approval?','Requirements depend on your address and project. Check local rules, HOA documents and available boundary information, then confirm approval responsibilities before installation.'],
    ['Can I request a quote before choosing a material?','Yes. Share your address, goals, rough layout and photos. The team can compare practical material options for the same fence line.']
  ].map(([question,answer])=>'<details><summary>'+question+'</summary><p>'+answer+'</p></details>').join('');
  processSection?.after(faqSection);
  sections[0]?.before(q('.section-owner-home'));
}else if(path==='/contact/'){
  sections[0]?.classList.add('section-blue-tint');
}else{
  sections[0]?.classList.add('section-warm');
  sections[1]?.classList.add('section-blue-tint');
  sections[2]?.classList.add('section-warm');
}

// Keep the quote request as the single prominent CTA; exploration remains clear navigation.
qa('a.button:not([href="/contact/"])').forEach((link) => {
  link.className = 'text-link' + (link.closest('.hero, .section-comparison-home') ? ' light' : '');
});
qa('a.button[href="/contact/"], a.nav-cta').forEach((link) => {
  link.textContent = 'Request a Free Quote';
});
qa('a[href="/contact/"]').forEach((link) => {
  link.textContent = 'Request a Free Quote';
});
if (path === '/indiana-fence-company/') {
  set('.split .button[href="/contact/"]', 'Request a Free Quote');
}
const smallWords = new Set(['a','an','and','as','at','by','for','from','in','of','on','or','the','to','with']);
function titleCaseAction(label) {
  return label.split(/(\s+)/).map((part, i) => {
    if (/^\s+$/.test(part)) return part;
    return part.split('-').map((word, j) => {
      const lower = word.toLowerCase();
      return i > 0 && j === 0 && smallWords.has(lower) ? lower : lower.charAt(0).toUpperCase() + lower.slice(1);
    }).join('-');
  }).join('');
}
qa('a.text-link[href^="/"], .filter-button, #quote-form button[type="submit"]').forEach((el) => {
  el.textContent = titleCaseAction(el.textContent);
});
