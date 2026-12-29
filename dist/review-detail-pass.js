/* Final review pass: section rhythm, useful details, and predictable controls. */
(() => {
  const main=document.querySelector('#main'); if(!main)return;
  const path=location.pathname.replace(/\/+$/,'/')||'/';
  const sectionFor=phrase=>[...main.querySelectorAll('section')].find(s=>s.querySelector('h2')?.textContent.toLowerCase().includes(phrase.toLowerCase()));
  main.querySelectorAll('h1').forEach(h=>{
    if(h.closest('.hero,.page-hero,.p1-hero'))return;
    const replacement=document.createElement('h2');
    [...h.attributes].forEach(a=>replacement.setAttribute(a.name,a.value));
    replacement.innerHTML=h.innerHTML;h.replaceWith(replacement);
  });
  const moveFaq=()=>{
    const faq=main.querySelector('section.faq-unified,section.city-faq,section.section-faq-home');
    const cta=[...main.querySelectorAll(':scope > section')].reverse().find(s=>s.matches('.service-cta,.p1-cta')||s.querySelector('.quote-banner'));
    if(faq&&cta&&faq.nextElementSibling!==cta)cta.before(faq);
  };
  moveFaq();

  if(path==='/'){
    const materials=main.querySelector('.home-materials .material-grid');
    if(materials&&materials.children.length===4){
      const privacy=document.createElement('article');privacy.className='material-card home-privacy-card';
      privacy.innerHTML='<a class="card-image" href="/fences/privacy-fence/" aria-label="Explore Privacy Fences"><img src="/assets/gallery_vinyl.jpg" alt="Residential privacy fence around a yard" loading="lazy"></a><div class="card-body"><h3>Privacy fences.</h3><p>Privacy starts with the sightline you want to change. A patio may need a different screen from a full property edge. Compare solid vinyl and wood options at the same height and fence line, including the view from higher ground, gate access and ongoing care.</p><a class="text-link" href="/fences/privacy-fence/">Explore Privacy Fences</a></div>';
      materials.append(privacy);
    }
    main.querySelector('.home-project-copy a')?.remove();
  }
  if(path==='/services/'){
    sectionFor('start with the problem')?.classList.add('service-problem-centered');
  }
  sectionFor('how the work takes shape')?.classList.add('service-how-section');
  if(path==='/fences/'){
    sectionFor('from yard problem to installed fence')?.classList.add('fence-hub-steps');
  }
  sectionFor('compare the whole project')?.classList.add('compare-project-section');
  const fence=/^\/fences\/(privacy|vinyl|wood|aluminum|chain-link)-fence\/$/.test(path);
  if(fence){
    const storyLead=main.querySelector('.service-story .story-lead');
    const originalStory=storyLead?.textContent.trim();
    storyLead?.remove();
    const styles=main.querySelector('.fence-style-section');
    styles?.querySelector('.fence-style-heading p')?.remove();
    const interactive=main.querySelector('#inside-fence');
    const copy=interactive?.querySelector('.fence-interactive-copy > p');
    if(copy){
      const names={
        'privacy-fence':'A privacy fence changes the view from the patio and the house. Compare the sightline, height and ground gap before settling on a solid panel or wood board pattern.',
        'vinyl-fence':'The finished vinyl panel is only part of the choice. Explore the sleeve, steel support and connections, then ask how the proposed gates and ground conditions affect your own installation.',
        'wood-fence':'Wood brings a natural face to the yard. The board pattern, rails, post support and finish care work together, especially where grade or gate openings interrupt the run.',
        'aluminum-fence':'An open boundary preserves the view while defining the edge. Look at picket openings, bottom clearance, grade and gates; check applicable pool requirements for your address.',
        'chain-link-fence':'An open enclosure depends on more than its mesh. Compare the framework, corners, ground gap and gate route before confirming the specified finish and support.'
      };
      copy.textContent=names[path.split('/')[2]];
      if(originalStory){
        const context=document.createElement('p');context.className='fence-diagram-context';
        context.textContent=originalStory;copy.after(context);
      }
    }
    // The diagram already provides a route to the quote in its own copy.
    main.querySelector('.service-process .process-intro .button')?.remove();
    const styleNotes={
      'privacy-fence':['Compare the sightline from your seating area and ask how a gate will continue the screen.','Look at the board face from both sides and discuss the care you are willing to plan.','Ask how the overlapping pattern meets corners and gate openings.'],
      'vinyl-fence':['Look from the patio and from higher ground before confirming the height.','Check whether the open top changes the privacy you need while seated.','Review the openings from both sides of the line, especially near a patio.','Measure the lower gap and picket spacing if a pet will use this yard.','Compare the view through the pickets with the front-yard setting.','Check the lowest point of the curve and the view from the house.'],
      'wood-fence':['Discuss the view from both sides and the expected change in board gaps.','Ask how corners, gates and changes in grade affect the overlapping layout.','Check spacing and the lower gap against the way children or pets use the yard.','Compare the curve from the street and the house before choosing a height.','Discuss where rails and posts support the long horizontal runs.','Review how the layered face meets the gate and what finish care it needs.'],
      'aluminum-fence':['Confirm the lower opening along slopes rather than judging only the level sample.','Discuss whether this height suits the view and access you want to preserve.','Check local requirements if the boundary will serve a pool area.'],
      'chain-link-fence':['Ask which parts of the proposed framework share the chosen coating.','Walk the property edge to identify grade changes and support at turns.','Measure the equipment that needs access before settling on a gate width.']
    }[path.split('/')[2]];
    styles?.querySelectorAll('.fence-style-card .flip-back p').forEach((p,i)=>{
      if(styleNotes?.[i]&&!p.textContent.includes(styleNotes[i]))p.textContent+=' '+styleNotes[i];
    });
    // Each hotspot places the explanation beside the part selected, never off the image.
    interactive?.querySelectorAll('.fence-hotspot').forEach((button,i)=>{
      button.addEventListener('click',()=>requestAnimationFrame(()=>{
        const popup=interactive.querySelector('.fence-point-popover');if(!popup||popup.hidden)return;
        const rect=button.getBoundingClientRect(),image=interactive.querySelector('.fence-diagram-image').getBoundingClientRect();
        const width=popup.offsetWidth,height=popup.offsetHeight;
        const left=rect.left-image.left+(i%2===0?-width-12:rect.width+12);
        popup.style.left=`${Math.max(8,Math.min(image.width-width-8,left))}px`;
        popup.style.top=`${Math.max(8,Math.min(image.height-height-8,rect.top-image.top-height/2))}px`;
      }));
    });
    const feature=main.querySelector('.service-six');
    feature?.classList.add('fence-install-feature');
    feature?.querySelectorAll('.six-grid article').forEach(article=>article.classList.add('feature-row'));
    const offer=main.querySelector('.service-offer');
    offer?.classList.add('fence-benefit-steps');
    const material=path.split('/')[2];
    const additions={
      'privacy-fence':['Check the view while seated and standing so the screen reaches the place you actually want to use.','A complete pet boundary also depends on the ground gap and the gate that gets opened every day.','Hold the same fence line and height when comparing the look and future care of each material.','Walk the route with equipment in mind before choosing clear width, swing and latch placement.'],
      'vinyl-fence':['Compare the panel from the part of the yard where privacy matters most, including any higher neighboring ground.','Review how the selected panel follows grade so the lower gap and finished line are clear.','Ask which support system and connections are specified beneath the finished vinyl appearance.','Plan the gate and its supporting posts around the route you use, not as an afterthought.'],
      'wood-fence':['Compare board layouts from both sides of the fence, including how small spaces may change as wood dries.','Plan the height and bottom gap against the view and access your household needs.','Ask what preparation and finish care the chosen wood will need as it weathers.','Confirm the support and hardware for a wood gate that will be opened repeatedly.'],
      'aluminum-fence':['Check where an open view matters and where screening would be a better fit.','Compare picket openings and lower clearance against pets or the property use.','Review the grade and post layout before assuming a standard panel fits the whole line.','If the fence is part of a pool barrier, confirm the applicable gate and latch requirements for the address.'],
      'chain-link-fence':['Match mesh, height and bottom clearance to the enclosure you need.','Plan the gate route for people, pets and equipment before finalizing the line.','Ask which coating and framework components appear in the written proposal.','Check ends, corners and grade changes so the whole run works as one boundary.']
    }[material];
    if(additions)offer?.querySelectorAll('.offer-list article p').forEach((p,i)=>{
      if(additions[i]&&!p.textContent.includes(additions[i]))p.textContent+=' '+additions[i];
    });
  }
  const city=path.match(/^\/indiana-fence-company\/([a-z-]+)-indiana-fence-company\/$/)?.[1];
  if(city){
    main.querySelectorAll('.p1-neighbor-list p').forEach(p=>{
      if(/These names help orient|not separate offices|claim that every address/i.test(p.textContent))
        p.textContent='We work with homeowners across this area. Tell us your street address and what you want the fence to do, and we’ll confirm how we can help.';
    });
    main.querySelectorAll('.service-facts small').forEach(p=>{
      if(/No separate .* office/i.test(p.textContent))
        p.textContent='Our Kokomo team serves this area. Share your address to confirm the next step.';
    });
    main.querySelectorAll('figcaption').forEach(p=>{
      if(/Material or project imagery/i.test(p.textContent))p.remove();
    });
    const short={
      kokomo:'Fence installation in Kokomo for the yard you use.',
      tipton:'Tipton fence installation starts with your property.',
      marion:'A useful fence plan for your Marion yard.',
      frankfort:'Fence planning for Frankfort homes and yards.',
      westfield:'Westfield fence services for your usable yard.',
      noblesville:'Fences for Noblesville homes, pools and pets.',
      greentown:'Greentown fence services that fit the setting.',
      russiaville:'A fence plan for your Russiaville routine.',
      sharpsville:'Fencing in Sharpsville with the site in mind.',
      galveston:'Galveston fences for privacy, pets and access.',
      walton:'Fence services in Walton for the space you use.'
    };
    if(short[city])main.querySelector('.page-hero h1,.p1-hero h1')?.replaceChildren(document.createTextNode(short[city]));
  }
  if(path==='/indiana-fence-company/'){
    const intro=sectionFor('a fence plan starts at your address');
    const find=main.querySelector('.area-find-map');
    const map=find?.querySelector('.local-map');
    const introText=find?.querySelector('.section-header p')?.textContent.trim();
    if(intro&&map){
      const wrap=intro.querySelector('.wrap');
      wrap?.classList.add('area-intro-map');
      wrap?.append(map);
      if(introText&&!intro.textContent.includes(introText)){
        const p=document.createElement('p');p.className='area-map-help';p.textContent=introText;
        (intro.querySelector('.split > div')||intro.querySelector('.wrap'))?.append(p);
      }
      find.remove();
    }
    const guides=sectionFor('fence guides for 11');
    guides?.querySelectorAll('.city-grid a').forEach(a=>a.classList.add('guide-location-tile'));
    const steps=main.querySelector('.area-steps-feature');
    steps?.querySelectorAll('.area-steps-grid article strong').forEach((strong,i)=>{
      strong.textContent=['Send the setting','Review the choices','Confirm the work'][i];
      const icon=strong.parentElement.querySelector(':scope > svg');
      if(icon){const row=document.createElement('div');row.className='area-step-heading';strong.before(row);row.append(icon,strong);}
    });
  }
  if(path==='/company/about-us/'){
    const early=main.querySelectorAll(':scope > section')[1];
    if(early&&!early.querySelector('iframe')){
      const video=document.createElement('div');video.className='why-welcome-video';
      video.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/2Ank7Dd2t9c" title="Welcome to Ideal Fence from James and Monica" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
      early.querySelector('.wrap')?.append(video);
    }
  }
  if(path==='/contact/'){
    sectionFor('what happens after you reach out')?.querySelectorAll('.p1-flow article').forEach((article,i)=>{
      article.querySelector('strong')?.remove();
      article.classList.add('contact-icon-step');
      const heading=article.querySelector('h3'),icon=article.querySelector('svg.tabler-icon');
      if(heading&&icon){const row=document.createElement('div');row.className='contact-step-heading';heading.before(row);row.append(icon,heading);}
    });
  }
  main.querySelectorAll('section:not(.hero):not(.page-hero):not(.p1-hero) h2').forEach(h=>{
    if(h.querySelector('.yellow-accent')||h.closest('.hero,.page-hero,.p1-hero'))return;
    const value=h.textContent.trim(),words=value.split(/\s+/);
    if(words.length<3)return;
    const end=words.slice(-Math.min(2,words.length-1)).join(' ');
    h.replaceChildren(document.createTextNode(value.slice(0,-end.length)));
    const span=document.createElement('span');span.className='yellow-accent';span.textContent=end;h.append(span);
  });
  // Add a useful next decision where a card still has room. Keep the question
  // specific to the service or material instead of duplicating the page lead.
  const nextDecision={
    'fence installation':'Ask how the proposed line, foundation and gate locations appear in the written scope.',
    'fence replacement and removal':'Confirm how old posts, debris and the transition to the new line will be handled.',
    'gate installation and replacement':'Check the widest item that must pass through and the direction the gate should swing.',
    'fence repair':'Ask what adjoining supports must be checked before the repair is considered complete.',
    'fence cleaning, staining and maintenance':'Agree on preparation, material condition and which areas the proposed work covers.',
    'privacy fences':'Look at the screen from the place you sit, not only from the property edge.',
    'vinyl fences':'Compare the finished panel and the support specified beneath it.',
    'wood fences':'Ask what the boards may look like as they weather and what care is expected.',
    'aluminum fences':'Confirm how the open line handles a slope, an opening and any pool access.',
    'chain-link fences':'Include the mesh, framework, lower gap and gate in the same comparison.'
  };
  main.querySelectorAll('.p1-services-grid .full-flip-card,.p1-options-grid .full-flip-card,.area-catalog .full-flip-card').forEach(card=>{
    const title=card.querySelector('.flip-front h3')?.textContent.toLowerCase().replace(/[.!?]$/,'').trim();
    const p=card.querySelector('.flip-back p'),extra=nextDecision[title];
    if(p&&extra&&p.textContent.trim().split(/\s+/).length<52&&!p.textContent.includes(extra))p.textContent+=' '+extra;
  });
})();
