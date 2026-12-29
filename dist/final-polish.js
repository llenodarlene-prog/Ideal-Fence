/* Final layout and content review. Runs after the page-specific content scripts. */
(() => {
  const main=document.querySelector('#main'); if(!main)return;
  const path=location.pathname.replace(/\/+$/,'/')||'/';
  const sections=()=>[...main.querySelectorAll(':scope > section')];
  const find=words=>sections().find(s=>s.querySelector('h2')?.textContent.toLowerCase().includes(words.toLowerCase()));

  if(path==='/'){
    const guide=main.querySelector('.home-guide');
    const photo=guide?.querySelector('.home-guide-media figure');
    if(photo)photo.classList.add('guide-portrait-fit');
    const steps=[
      'Tell us where you spend time outside, what feels exposed and how people or pets move through the yard. A few photos and your address give us a useful starting point.',
      'We’ll compare the materials, fence line, gate openings and support system against your goal. Your quote should make the proposed work clear enough to discuss before you decide.',
      'Once the layout and installation details are agreed, the crew installs the specified fence and gates. Review the finished work and care information with the team.'
    ];
    main.querySelectorAll('.home-plan .mini-step p').forEach((p,i)=>p.textContent=steps[i]);
    main.querySelector('.home-material-action')?.remove();
    const project=main.querySelector('.home-project-proof');
    const reviews=main.querySelector('.home-proof-reviews');
    if(project&&reviews){const chapter=document.createElement('section');chapter.className='home-project-chapter';chapter.innerHTML='<div class="wrap"></div>';chapter.querySelector('.wrap').append(project);reviews.before(chapter);}
    const closing=main.querySelector('.quote-banner');
    const reassurance=closing?.querySelector('.home-closer-reassurance');
    if(reassurance){const p=closing.querySelector('p:not(.home-closer-reassurance)');if(p)p.textContent=p.textContent.trim()+' You can begin before choosing a material.';reassurance.remove();}
  }

  if(path.startsWith('/services/')&&path!=='/services/'){
    const choice=main.querySelectorAll('.p1-choice-list article p');
    const concise=[
      'Compare the view you need to screen with the openness you want to keep.',
      'Check openings, ground gaps and latches along the full boundary.',
      'Keep sightlines, grade and gate routes in the same plan.',
      'Measure the clear opening, swing and support for daily access.'
    ];
    if(path==='/services/fence-installation/')choice.forEach((p,i)=>p.textContent=concise[i]);
  }

  if(path==='/resources/photo-gallery/'){
    const gallery=main.querySelector('.gallery');
    gallery?.querySelectorAll('.gallery-item').forEach((card,i)=>{
      const title=card.querySelector('h3')?.textContent.trim(),img=card.querySelector('img');
      if(!title||!img)return;
      const back=document.createElement('div');back.className='gallery-flip-back';
      back.innerHTML=`<h3>${title}</h3><p>Use this photograph to point out the look, openness and setting you like. Your own fence plan should check the line, gates, grade, foundation and care for your property. Ask which project details are confirmed before treating this image as an installation example for your yard.</p><a class="button button-yellow" href="/contact/">Request a Free Fence Quote</a>`;
      card.classList.add('gallery-flip');card.tabIndex=0;card.setAttribute('aria-label',`${title}. Press Enter to see planning details`);
      card.append(back);card.addEventListener('click',e=>{if(!e.target.closest('a'))card.classList.toggle('is-flipped')});
      card.addEventListener('keydown',e=>{if(e.target===card&&(e.key==='Enter'||e.key===' ')){e.preventDefault();card.classList.toggle('is-flipped')}});
    });
    const detail=find('which detail would you want');if(detail)detail.classList.add('work-deep-blue');
    const scope=find('from a photo to a project scope');if(scope)scope.classList.add('work-scope-white');
    const images=main.querySelectorAll('.section .split .visual img');
    if(images.length>1)images[1].closest('.split')?.classList.add('image-left');
  }

  if(path==='/company/about-us/'){
    const proposal=find('what a useful proposal makes clear');
    const work=find('the work we offer');
    if(proposal&&work)work.after(proposal);
  }
  if(path==='/compare-fences/'){
    const faq=main.querySelector('.faq-unified');
    const close=main.querySelector('.quote-banner,.p1-cta,.service-cta')?.closest('section');
    if(faq&&close)close.before(faq);
  }
  if(path==='/contact/'){
    const next=find('what happens after you reach out');
    if(next)next.classList.add('contact-next-feature');
    const call=next?.querySelector('.p1-call a');if(call){call.classList.add('button','button-yellow');call.textContent='Call Ideal Fence';}
  }
  const icons={
    measure:'<path d="M19.875 12c.621 0 1.125 .512 1.125 1.143v5.714c0 .631 -.504 1.143 -1.125 1.143h-15.875a1 1 0 0 1 -1 -1v-5.857c0 -.631 .504 -1.143 1.125 -1.143h15.75"/><path d="M9 12v2M6 12v3M12 12v3M18 12v3M15 12v2M3 3v4M3 5h18M21 3v4"/>',
    support:'<path d="M11.46 20.846a12 12 0 0 1 -7.96 -14.846a12 12 0 0 0 8.5 -3a12 12 0 0 0 8.5 3a12 12 0 0 1 -.09 7.06"/><path d="M15 19l2 2l4 -4"/>',
    place:'<path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/><path d="M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0"/>'
  };
  const icon=(name)=>`<svg class="tabler-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
  if(path==='/compare-fences/')main.querySelectorAll('.compare-icon').forEach((el,i)=>el.innerHTML=icon(['measure','support','place'][i%3]));
  if(path==='/contact/')main.querySelectorAll('.contact-next-feature .p1-flow article strong').forEach((el,i)=>el.insertAdjacentHTML('afterend',icon(['place','measure','support'][i%3])));

  const city=path.match(/^\/indiana-fence-company\/([a-z-]+)-indiana-fence-company\/$/)?.[1];
  if(city){
    const name=city.replace(/(^|-)[a-z]/g,m=>m.replace('-','').toUpperCase());
    const services=find(`fence services in ${name}`),options=find(`fence options for ${name}`);
    if(services&&options){const early=sections().find((s,i)=>i>0&&s!==services&&s!==options&&s.querySelector('h2')&&!s.classList.contains('faq-unified'));if(early)early.after(services);}
    const faq=main.querySelector('.faq-unified,.city-faq');
    const cta=main.querySelector('.service-cta,.p1-cta,.quote-banner')?.closest('section');
    if(faq&&cta&&faq!==cta)cta.before(faq);
    if(city==='kokomo'){
      const prepare=find('what should you map before a Kokomo fence quote');
      const routine=find('make the Kokomo yard work for your routine');
      const facts=routine?.querySelector('.service-facts');
      const list=prepare?.querySelector('.editorial-steps');
      if(prepare&&routine&&facts&&list){
        const rail=document.createElement('div');rail.className='local-prep-rail';list.before(rail);rail.append(list,facts);
        const useful=routine.querySelector('p:last-of-type')?.textContent.trim();
        if(useful)prepare.querySelector('.rich-two > div:first-child p.lead')?.insertAdjacentText('beforeend',' '+useful);
        routine.remove();
      }
      const mapSection=find('within Kokomo and nearby')||main.querySelector('.with-area-map');
      if(mapSection)mapSection.classList.add('kokomo-map-section');
      const imageSection=find('Kokomo has more than one kind of yard');
      if(imageSection&&!imageSection.querySelector('.kokomo-place-photo')){
        imageSection.querySelector('.wrap')?.insertAdjacentHTML('beforeend',`<figure class="kokomo-place-photo"><img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/I_Love_Kokomo_downtown_art_work.jpg/960px-I_Love_Kokomo_downtown_art_work.jpg" alt="I Love Kokomo artwork in downtown Kokomo, Indiana" loading="lazy"><figcaption>Downtown Kokomo, photographed by JJIndiana. <a href="https://commons.wikimedia.org/wiki/File:I_Love_Kokomo_downtown_art_work.jpg" target="_blank" rel="noopener">CC0 source</a>. Project photos elsewhere on this page show fence examples.</figcaption></figure>`);
      }
    }
  }

  // Keep cards readable without discarding the useful content for search or assistive technology.
  const additions={
    'privacy fences':'Check the patio sightline and neighboring grade before choosing a height. Ask where an open section might preserve a useful view.',
    'vinyl fences':'Confirm the post foundation, gate framing and cleaning routine in the written installation scope.',
    'wood fences':'Discuss the board pattern, support and finish care. Weather changes the appearance over time.',
    'aluminum fences':'Check the grade, picket spacing and latches. Confirm any pool-barrier requirements for your actual address.',
    'chain-link fences':'Review mesh, coating, bottom clearance and gate width around pets and equipment.',
    'fence installation':'Mark the useful fence line first. Connect the material, foundation and gate locations to how you use the yard.',
    'fence replacement and removal':'Show what failed and what comes down. Confirm old-post removal and debris handling in the scope.',
    'gate installation and replacement':'Measure what must pass through. Review clear width, swing, latch and supporting posts together.',
    'fence repair':'A damaged panel may be only the visible symptom. Check adjoining posts and connections before choosing a repair.',
    'fence cleaning, staining and maintenance':'Identify the material and condition first. Cleaning, existing-wood staining and hardware care call for distinct preparation.'
  };
  main.querySelectorAll('.full-flip-card').forEach(card=>{
    const h=card.querySelector('.flip-front h3')?.textContent.toLowerCase().replace(/[.!?]$/,'').trim();
    const p=card.querySelector('.flip-back p');if(!p)return;
    const words=p.textContent.trim().split(/\s+/).length;
    if(words<39&&additions[h])p.textContent=p.textContent.trim()+' '+additions[h];
  });

  // Each answer stays in the page markup when its disclosure is closed.
  const guidance=(question,count)=>{
    const q=question.toLowerCase();
    const short=count>=20;
    if(/price|cost|quote|estimate|compare/.test(q))return short?'Compare the same line, height and gates when reviewing the written scope.':'Keep the line, height and gate count consistent across proposals. Ask which preparation, supports and removal work are included so the price reflects the same project.';
    if(/gate|opening|access/.test(q))return short?'Confirm clear width, swing, latch and post support for your route.':'Share a photograph of the route and what must pass through it. The team can discuss clear width, swing, latch and post support before pricing the opening.';
    if(/material|vinyl|wood|aluminum|chain.link|privacy/.test(q))return short?'Compare the same fence line and gates before choosing from a sample.':'The right choice depends on sightlines, upkeep and enclosure needs at your address. Compare the same line and gate plan before deciding from a panel photograph alone.';
    if(/permit|hoa|rule|boundary|property|jurisdiction|neighborhood/.test(q))return short?'Use the current parcel documents for the actual installation address.':'Bring the survey or plot information you have and any current association guidance. Confirm which office reviews your address before finalizing the proposed line and height.';
    if(/repair|replace|damage|post/.test(q))return short?'Show the adjoining posts and full run, not only the damaged part.':'Photograph the full run and the affected detail so the team can see adjoining supports or gates. Put the limits of the proposed repair in writing.';
    return short?'Share your address, photos and the change you want in the yard.':'Begin with the address, a few photographs and what you want to change. The team can discuss the line, material, gates and next step for your actual property.';
  };
  main.querySelectorAll('.faq-unified details,.city-faq details').forEach(details=>{
    const answer=details.querySelector('p'),question=details.querySelector('summary')?.textContent||'';
    if(!answer)return;
    const count=answer.textContent.trim().split(/\s+/).length;
    if(count<30)answer.textContent=answer.textContent.trim()+' '+guidance(question,count);
  });
  // The visible answers are authoritative for any FAQ structured data on this mockup.
  const faqData=[...main.querySelectorAll('.faq-unified details,.city-faq details')].map(d=>({ '@type':'Question',name:d.querySelector('summary')?.textContent.trim(),acceptedAnswer:{'@type':'Answer',text:d.querySelector('p')?.textContent.trim()}})).filter(x=>x.name&&x.acceptedAnswer.text);
  if(faqData.length){document.querySelectorAll('script[type="application/ld+json"]').forEach(script=>{try{const data=JSON.parse(script.textContent);const nodes=data['@graph']||[data];nodes.forEach(n=>{if(n['@type']==='FAQPage')n.mainEntity=faqData});script.textContent=JSON.stringify(data)}catch(e){}});}
  // Service pages have a static entity and a more detailed generated entity. Merge their
  // useful properties into one node so the rendered graph does not describe the same offer twice.
  const schemaScripts=[...document.querySelectorAll('script[type="application/ld+json"]')];
  const graphs=schemaScripts.map(script=>{try{return JSON.parse(script.textContent)}catch(e){return null}});
  const webpage=graphs[0]?.['@graph']?.find(n=>n['@type']==='WebPage');
  if(webpage){
    webpage.name=document.title;
    webpage.description=document.querySelector('meta[name="description"]')?.content||webpage.description;
  }
  const primaryService=graphs[0]?.['@graph']?.find(n=>n['@type']==='Service');
  if(primaryService){
    graphs.slice(1).forEach((data,i)=>{
      if(!Array.isArray(data?.['@graph']))return;
      const duplicates=data['@graph'].filter(n=>n['@type']==='Service'&&n.name===primaryService.name);
      duplicates.forEach(n=>{
        if(n.description&&!primaryService.description)primaryService.description=n.description;
        if(n.serviceType&&!primaryService.serviceType)primaryService.serviceType=n.serviceType;
        if(n.areaServed)primaryService.areaServed=n.areaServed;
      });
      if(duplicates.length){data['@graph']=data['@graph'].filter(n=>!duplicates.includes(n));schemaScripts[i+1].textContent=JSON.stringify(data)}
    });
  }
  if(webpage||primaryService)schemaScripts[0].textContent=JSON.stringify(graphs[0]);

  // A consistent final accent is applied only to section headings. Heroes keep their composition.
  main.querySelectorAll('section h2').forEach(h=>{
    if(h.querySelector('.yellow-accent'))return;
    const text=h.textContent.trim();if(!text)return;
    const words=text.split(/\s+/);const count=words.length>7?3:words.length>3?2:1;
    const suffix=words.slice(-count).join(' '),prefix=text.slice(0,-suffix.length);
    h.replaceChildren(document.createTextNode(prefix));
    const mark=document.createElement('span');mark.className='yellow-accent';mark.textContent=suffix;h.append(mark);
  });
  main.querySelectorAll('section h2').forEach(h=>{
    const section=h.closest('section');
    if(section?.classList.contains('hero')||section?.classList.contains('page-hero')||section?.classList.contains('p1-hero'))return;
    if(h.closest('.split,.home-guide-layout,.service-story .story-grid,.contact-editorial .p1-grid,.p1-decision-layout'))return;
    h.classList.add('wide-section-heading');
    if(h.textContent.trim().length>48)h.classList.add('heading-compact');
  });
  main.querySelectorAll('section').forEach(section=>{
    const bg=getComputedStyle(section).backgroundColor;
    const dark=section.classList.contains('p1-blue')&&!section.classList.contains('with-area-map')||section.classList.contains('fence-interactive')||section.classList.contains('home-guide')||section.classList.contains('contact-next-feature')||section.classList.contains('work-deep-blue')||bg==='rgb(29, 53, 82)'||bg==='rgb(32, 57, 86)';
    if(dark)section.classList.add('accent-on-dark');
  });
  // Adjacent light surfaces need a visible boundary, including generated city pages.
  let previous=null;
  sections().forEach(section=>{
    const rgb=getComputedStyle(section).backgroundColor.match(/^rgb\((\d+), (\d+), (\d+)\)$/);
    if(!rgb){previous=null;return;}
    let values=rgb.slice(1).map(Number);
    if(values.some(v=>v<175)){previous=null;return;}
    if(previous&&Math.hypot(...values.map((v,i)=>v-previous[i]))<48){
      const pale=previous.every(v=>v>247);
      section.classList.add(pale?'tone-break-pale':'tone-break-white');
      values=pale?[228,238,248]:[255,255,255];
    }
    previous=values;
  });
})();
