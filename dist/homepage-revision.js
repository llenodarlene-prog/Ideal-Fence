/* James's eight-part homepage content and layout review. */
(() => {
  if (location.pathname.replace(/\/+$/,'/') !== '/') return;
  const main=document.querySelector('#main');
  const hero=main?.querySelector('.hero');
  const choice=main?.querySelector('.choice-panel');
  const owner=main?.querySelector('.section-owner-home');
  const video=main?.querySelector('.home-welcome-video');
  const process=main?.querySelector('.section-process-home');
  const material=main?.querySelector('section:has(.material-grid)');
  const comparison=main?.querySelector('.section-comparison-home');
  const construction=main?.querySelector('.section-proof');
  const reviews=main?.querySelector('.home-reviews');
  const faq=main?.querySelector('.section-faq-home');
  const closer=main?.querySelector('.quote-banner')?.closest('section');
  if (![hero,choice,owner,video,process,material,construction,reviews,faq,closer].every(Boolean)) return;

  // 1. Outcome, local service, photo, and two clear routes.
  document.title='Fence Installation in Kokomo & North Central Indiana | Ideal Fence';
  const description=document.querySelector('meta[name="description"]');
  if (description) description.content='Enjoy your yard with a fence that fits your life. Ideal Fence guides Kokomo and North Central Indiana homeowners through material choices, gates and installation.';
  hero.querySelector('.hero-copy').insertAdjacentHTML('afterbegin','<div class="home-hero-location">Residential Fence Installation in Kokomo &amp; North Central Indiana</div>');
  hero.querySelector('h1').textContent='Enjoy your yard with a fence that fits your life.';
  hero.querySelector('.hero-copy>p').textContent='More privacy, room for your dog, or a finished look for your home. We’ll help you choose and install a fence around what matters to you.';
  const heroActions=hero.querySelector('.actions');
  heroActions.querySelector('a[href="/contact/"]').textContent='Request a Free Fence Quote';
  const optionLink=heroActions.querySelector('a[href="#choice-panel"]');
  if(optionLink){optionLink.textContent='Compare Fence Options';optionLink.href='/fences/';}

  // 2. Keep the interactive paths, remove the later explanation of the same problems.
  const yard=document.createElement('section');
  yard.className='home-yard-needs';
  yard.setAttribute('aria-labelledby','yard-needs-heading');
  yard.innerHTML='<div class="wrap"></div>';
  yard.querySelector('.wrap').append(choice);
  const choiceHead=choice.querySelector('.choice-head');
  choiceHead.querySelector('h2').id='yard-needs-heading';
  choiceHead.querySelector('h2').textContent='What would make your yard work better for you?';
  choiceHead.querySelector('span').textContent='Choosing materials, planning gates, and comparing quotes can leave you guessing. You shouldn’t have to figure it all out alone.';
  choice.querySelectorAll('.choice-tab span').forEach((label,i)=>{label.textContent=['More Privacy','Room for Your Dog','A Pool Boundary','An Open View'][i];});
  const repeated=[...main.querySelectorAll('main > section, #main > section')].find(s=>s.querySelector('h2')?.textContent.trim()==='The Yard Problem Shapes the Fence Plan.');
  repeated?.remove();

  // 3. One concise human guide, with the owner's photograph and the real welcome video.
  owner.className='home-guide';
  owner.setAttribute('aria-labelledby','home-guide-heading');
  owner.innerHTML=`<div class="wrap home-guide-layout">
    <div class="home-guide-copy"><span class="home-proof-label">The People Behind Ideal Fence</span>
      <h2 id="home-guide-heading">You don’t need a fence plan before you talk to us.</h2>
      <p class="lead">We’re James and Monica, the people behind Ideal Fence in Kokomo. We’ll help you understand your options and what your quote includes, so you can move forward with confidence.</p>
      <p>Since 2001, Ideal Fence has helped homeowners turn yard questions into a clear plan. We’ll discuss materials, gate locations and openings, preparation, and the installation described in your quote.</p>
      <a class="text-link light" href="/company/about-us/">Get to Know Ideal Fence</a>
    </div>
    <div class="home-guide-media">
      <figure><img src="/assets/owners.webp" alt="James and Monica of Ideal Fence" loading="lazy"><figcaption>James and Monica · Ideal Fence Owner Operators</figcaption></figure>
      <div class="home-guide-video"><iframe src="https://www.youtube-nocookie.com/embed/2Ank7Dd2t9c" title="Welcome to Ideal Fence video" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe><a class="text-link light" href="https://www.youtube.com/watch?v=2Ank7Dd2t9c" target="_blank" rel="noopener noreferrer">Watch on YouTube</a></div>
    </div>
  </div>`;
  video.remove();

  // 4. Bring the completed installation into the last step and repeat the quote action.
  process.className='section section-process-home home-plan';
  process.querySelector('h2').textContent='Three steps from questions to a finished fence';
  const steps=[
    ['Tell us what matters.','Share what you want your fence to do and what needs to change in your yard.'],
    ['Choose with confidence.','Review materials, layout, gates, and your project quote with our guidance.'],
    ['Bring your plan to life.','Confirm the installation details and have your fence installed.']
  ];
  process.querySelectorAll('.mini-step').forEach((el,i)=>{
    el.querySelector('h3').textContent=steps[i][0];
    el.querySelector('p').textContent=steps[i][1];
  });
  process.querySelector('.wrap')?.insertAdjacentHTML('beforeend','<div class="home-plan-action"><a class="button button-blue" href="/contact/">Request a Free Fence Quote</a></div>');

  // 5. Keep the image cards; use the comparison page for the full matrix.
  material.className='section home-materials';
  material.querySelector('h2').textContent='Find the fence that fits your yard';
  material.querySelector('.section-header p').textContent='Choose the look and everyday use that suit your space. We’ll help you compare the details for your property.';
  const benefits=[
    'Vinyl can make a patio feel more private or give a front yard an open picket edge. Compare the exact panel height, style, grade changes and gate openings. Ask what support system and cleaning routine are included in the plan for your property.',
    'Wood brings natural character and several ways to shape the view, including close boards and overlapping patterns. Talk through the look from both sides, how the line follows the ground, where gates belong and what finish care you can plan over time.',
    'Aluminum defines the yard without blocking the landscape. Check picket spacing, the lower gap on slopes and the gates you will use each day. If it surrounds a pool, confirm the complete barrier and local requirements for your specific address.',
    'Chain-link is a practical way to enclose a usable space while keeping the view open. Compare mesh, height, coating and lower clearance, then plan corners and gate width around pets, people and equipment. Review the full framework in the written quote.'
  ];
  material.querySelectorAll('.material-card p').forEach((p,i)=>p.textContent=benefits[i]);
  material.querySelectorAll('.material-card .text-link').forEach((a,i)=>a.textContent=['Explore Vinyl Fences','Explore Wood Fences','Explore Aluminum Fences','Explore Chain-Link Fences'][i]);
  material.querySelector('.material-grid')?.insertAdjacentHTML('afterend','<div class="home-material-action"><a class="text-link" href="/compare-fences/">Compare Fence Options</a></div>');
  comparison?.remove();

  // 6. Construction and finished-fence examples, with source-linked reviews.
  reviews.classList.add('home-proof-reviews');
  reviews.querySelector('.wrap')?.insertAdjacentHTML('afterbegin',`<div class="home-project-proof">
    <div class="home-project-copy"><span class="home-proof-label">See the Work Behind the Fence</span>
      <h2>See the detail and the finished fence</h2>
      <p>These photographs show the same yard as the galvanized steel foundation posts were installed and after its vinyl fence was finished. We’ll explain the post system, gates, and included work for your own project.</p>
      <a class="text-link" href="/resources/photo-gallery/">Explore Our Work</a></div>
    <div class="home-project-photos"><figure><img src="/assets/foundation.jpg" alt="Galvanized steel foundation posts before the vinyl fence was installed" loading="lazy"><figcaption>Steel foundation posts during installation</figcaption></figure><figure><img src="/assets/vinyl.jpg" alt="Finished white vinyl privacy fence at the same yard" loading="lazy"><figcaption>The finished vinyl fence at the same yard</figcaption></figure></div>
  </div>`);
  reviews.querySelector('.home-reviews-head h2').textContent='What homeowners say about working with us';
  reviews.querySelector('.home-reviews-head p').textContent='Real feedback about the finished fence, the crew, and care around the property.';
  const selected=new Set(['Ethan Craig','Paulette Greenberg','Alfred Monize']);
  reviews.querySelectorAll('.home-review-card').forEach(card=>{if(!selected.has(card.querySelector('h3')?.textContent))card.remove();});
  construction.remove();

  // 7. Answer the questions that might stop a first inquiry.
  faq.querySelector('h2').textContent='Frequently asked questions before you request a quote';
  faq.querySelector('.faq-layout > div > p').textContent='You can start with a question about the yard. We’ll help you work through the next decision.';
  const questions=[
    ['Do I Need to Choose a Material First?','No. Start with what you want your fence to do. We’ll help you compare suitable options for your property.'],
    ['What Affects the Price?','The length, material, height, ground, gates, and any existing-fence work affect the scope. A useful quote describes the same project you want installed.'],
    ['Can We Plan the Gates Together?','Yes. We’ll talk through where you need to enter the yard, what must pass through, and how the proposed gate will be supported.'],
    ['What Happens After I Request a Quote?','Share your address and a short description of the project. The team will review your information and discuss the next step with you. This form is a preview; you can call Ideal Fence now.']
  ];
  faq.querySelector('.accordion').innerHTML=questions.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('');

  // 8. End with a clear result and an easy first step.
  closer.querySelector('h2').textContent='Make more room for the life you want outside.';
  closer.querySelector('p').textContent='Tell us what matters to you. We’ll help you work through the options and plan a fence around the way you live.';
  closer.querySelector('a[href="/contact/"]').textContent='Request a Free Fence Quote';
  closer.querySelector('.quote-banner > div')?.insertAdjacentHTML('beforeend','<p class="home-closer-reassurance">You can begin before choosing a material.</p>');

  hero.after(yard,owner,process,material,reviews,faq,closer);
})();

