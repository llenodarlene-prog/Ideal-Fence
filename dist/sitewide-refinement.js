/* Sitewide review: layout, useful answers, and consistent interactions. */
(() => {
  const main = document.querySelector('#main');
  if (!main) return;
  const path = location.pathname.replace(/\/+$/, '/') || '/';
  const all = () => [...main.querySelectorAll(':scope > section')];
  const find = phrase => all().find(section => section.querySelector('h2')?.textContent.toLowerCase().includes(phrase.toLowerCase()));
  const closing = [...all()].reverse().find(section => section.matches('.service-cta,.p1-cta,.quote-banner') || section.querySelector('.quote-closer'));
  const faq = main.querySelector('section.faq-unified,section.city-faq');
  if (faq && closing && faq.nextElementSibling !== closing) closing.before(faq);

  // Use the last few words as one typographic unit. Earlier scripts already
  // preserve the heading copy; this pass changes only its presentation.
  main.querySelectorAll('section:not(.hero):not(.page-hero):not(.p1-hero) h2').forEach(h => {
    const full = h.textContent.trim();
    if (!full || h.closest('.hero,.page-hero,.p1-hero')) return;
    const words = full.split(/\s+/);
    const count = words.length > 3 ? Math.min(3, words.length - 2) : 1;
    const end = words.slice(-count).join(' ');
    const prefix = full.slice(0, -end.length);
    h.replaceChildren(document.createTextNode(prefix));
    const accent = document.createElement('span');
    accent.className = 'yellow-accent'; accent.textContent = end; h.append(accent);
    if (!h.closest('.split,.home-guide-layout,.story-grid,.contact-editorial,.area-example-layout,.rich-two,.area-place-layout')) h.classList.add('sitewide-heading');
  });

  if (path === '/fences/') {
    const grid = main.querySelector('.hub-material-grid');
    const featured = main.querySelector('.hub-privacy');
    if (grid && featured) {
      grid.prepend(featured);
      grid.classList.add('hub-flip-grid');
      [...grid.children].forEach(card => {
        const h = card.querySelector('h3')?.textContent.trim();
        const p = card.querySelector('p')?.textContent.trim();
        const img = card.querySelector('img');
        const a = card.querySelector('a');
        if (!h || !p || !img || !a) return;
        const face = document.createElement('div');face.className='flip-inner';
        const front = document.createElement('div');front.className='flip-face flip-front';
        const image=img.cloneNode(true);front.append(image);
        const label=document.createElement('div');label.className='flip-front-label';
        const title=document.createElement('h3');title.textContent=h;
        const hint=document.createElement('span');hint.className='flip-hint';hint.textContent='See how it fits ↻';
        label.append(title,hint);front.append(label);
        const back=document.createElement('div');back.className='flip-face flip-back';
        const bh=document.createElement('h3');bh.textContent=h;
        const desc=document.createElement('p');desc.textContent=p;
        const link=a.cloneNode(true);link.className='button button-yellow flip-cta';
        const ret=document.createElement('span');ret.className='flip-return';ret.textContent='Turn to front ↻';
        back.append(bh,desc,link,ret);face.append(front,back);card.replaceChildren(face);
        card.className='full-flip-card hub-flip-card';card.tabIndex=0;card.setAttribute('role','group');
        card.setAttribute('aria-label',`${h}. Press Enter to turn the card and read more`);
        card.setAttribute('aria-expanded','false');
        const turn=()=>{const open=card.classList.toggle('is-flipped');card.setAttribute('aria-expanded',String(open));};
        card.addEventListener('click',e=>{if(!e.target.closest('a'))turn();});
        card.addEventListener('keydown',e=>{if(e.target===card&&(e.key==='Enter'||e.key===' ')){e.preventDefault();turn();}});
      });
    }
  }

  if (path === '/indiana-fence-company/') {
    const start=all().find(s=>s.querySelector('.fact-box'));
    const guides=all().find(s=>s.querySelector('.city-grid'));
    const context=main.querySelector('.area-context');
    const steps=main.querySelector('.area-steps');
    const services=find('work we can discuss across the service area');
    const options=find('choose a fence option');
    start?.querySelector('.fact-box')?.remove();
    const lead=start?.querySelector('.split > div');
    if(lead){lead.querySelectorAll('p').forEach((p,i)=>p.textContent=i===0?'Tell us where the project is and what you want the space to do. We serve Kokomo and surrounding communities, and a useful fence plan begins with your address, layout and everyday needs.':'Use the city guides to explore local questions, then talk with our Kokomo team about the exact property and the work you have in mind.');}
    if(start)start.querySelector('h2')?.replaceChildren(document.createTextNode('A fence plan starts at your address.'));
    if(context&&guides){
      start?.after(guides);
      guides.querySelector('h2')?.replaceChildren(document.createTextNode('Fence guides for 11 Indiana communities.'));
      const cityGrid=guides.querySelector('.city-grid');
      if(cityGrid&&cityGrid.querySelectorAll('a').length===11)cityGrid.insertAdjacentHTML('beforeend','<a href="/contact/"><span>Tell us your location</span><span aria-hidden="true">↗</span></a>');
      const old=guides.querySelector('.section-header p');if(old)old.textContent='Choose a local guide for questions about the fence line, materials, gates and property review. We work from one Kokomo location and confirm the next step for your actual address.';
      const map=main.querySelector('.local-map');
      if(map){
        const findSection=document.createElement('section');findSection.className='area-find-map';
        findSection.innerHTML='<div class="wrap"><div class="section-header"><h2>Find your community.</h2><p>Our service area reaches beyond Kokomo. Use the map to locate your property, then send the address and the yard problem you want to solve. We will confirm availability and discuss a useful starting point.</p><a class="button button-blue" href="/contact/">Request a Free Fence Quote</a></div></div>';
        findSection.querySelector('.wrap').append(map);guides.after(findSection);
      }
      context.querySelector('h2')?.replaceChildren(document.createTextNode('Plan for the yard at your address.'));
    }
    const oldMapSection=main.querySelector('.with-area-map');
    if(oldMapSection && !oldMapSection.querySelector('.local-map'))oldMapSection.remove();
    const catalog=(title,intro,items,base,cls)=>{
      const section=document.createElement('section');section.className=`p1-section ${cls} area-catalog`;
      const wrap=document.createElement('div');wrap.className='wrap';
      const head=document.createElement('div');head.className='p1-heading';
      const h=document.createElement('h2');h.textContent=title;
      const p=document.createElement('p');p.textContent=intro;head.append(h,p);wrap.append(head);
      const grid=document.createElement('div');grid.className='p1-grid area-catalog-grid';
      items.forEach(([label,slug,img,copy])=>{
        const card=document.createElement('article');card.className='full-flip-card';card.tabIndex=0;card.setAttribute('role','group');card.setAttribute('aria-expanded','false');card.setAttribute('aria-label',`${label}. Press Enter to read the planning detail`);
        const inner=document.createElement('div');inner.className='flip-inner';
        const front=document.createElement('div');front.className='flip-face flip-front';
        const image=document.createElement('img');image.src=`/assets/${img}`;image.alt=`${label} fence example`;image.loading='lazy';
        const frontLabel=document.createElement('div');frontLabel.className='flip-front-label';
        const frontTitle=document.createElement('h3');frontTitle.textContent=label;
        const hint=document.createElement('span');hint.className='flip-hint';hint.textContent='See the local planning detail ↻';frontLabel.append(frontTitle,hint);front.append(image,frontLabel);
        const back=document.createElement('div');back.className='flip-face flip-back';
        const backTitle=document.createElement('h3');backTitle.textContent=label;
        const desc=document.createElement('p');desc.textContent=copy;
        const a=document.createElement('a');a.className='button button-yellow flip-cta';a.href=`${base}${slug}/`;a.textContent=base==='/services/'?`Explore ${label}`:`Compare ${label}`;
        const ret=document.createElement('span');ret.className='flip-return';ret.textContent='Turn to front ↻';back.append(backTitle,desc,a,ret);inner.append(front,back);card.append(inner);grid.append(card);
        const turn=()=>{const open=card.classList.toggle('is-flipped');card.setAttribute('aria-expanded',String(open));};
        card.addEventListener('click',e=>{if(!e.target.closest('a'))turn();});card.addEventListener('keydown',e=>{if(e.target===card&&(e.key==='Enter'||e.key===' ')){e.preventDefault();turn();}});
      });wrap.append(grid);section.append(wrap);return section;
    };
    const serviceItems=[
      ['Fence installation','fence-installation','installation-new.webp','Start with the space you want to use, then plan a new line, height, support and gates around that need. The address helps identify the property review to discuss.'],
      ['Fence replacement and removal','fence-replacement-removal','replacement-new.jpg','If the existing fence is failing, photograph the full run and the troublesome parts. Discuss what comes down, what stays and whether the old layout still serves the yard.'],
      ['Gate installation and replacement','gate-installation-replacement','gate-new.jpg','A gate should fit the route from house to yard. Measure equipment access and review clear opening, swing, latch and supporting posts before settling on the scope.'],
      ['Fence repair','fence-repair','repair-new.jpg','An isolated break and a shifting run call for different work. Show the adjoining posts and connections so the team can discuss repair limits against a wider replacement.'],
      ['Fence cleaning, staining and maintenance','fence-cleaning-staining-maintenance','maintenance-new.jpg','Care depends on the existing material and condition. Share photos of weathering, finish and hardware so cleaning, existing-wood staining or maintenance can be scoped appropriately.']
    ];
    const fenceItems=[
      ['Privacy fences','privacy-fence','gallery_vinyl.jpg','Think about the view into the patio or the place you gather. A local yard plan should compare solid wood and vinyl along the same line, height and gate layout.'],
      ['Vinyl fences','vinyl-fence','vinyl.jpg','Solid and open vinyl styles serve different needs. Ask how the post foundation, panel, grade and gates will work together on your property, along with the care you can expect.'],
      ['Wood fences','wood-fence','wood.jpg','Wood can bring a natural screen and flexible board patterns. Compare the view, support, finish care and access around your actual yard, rather than selecting a sample alone.'],
      ['Aluminum fences','aluminum-fence','aluminum.jpg','An ornamental boundary can preserve a view. Check spacing, grade and latches for the planned line, and confirm applicable pool or property rules for the installation address.'],
      ['Chain-link fences','chain-link-fence','chainlink.jpg','An open mesh enclosure can make sense for a pet or utility area. Discuss mesh, bottom clearance, coating, gate width and the route you use every day.']
    ];
    if(steps){
      steps.before(catalog('Fence services across our service area.','Choose the kind of work before you choose a panel. These guides explain what to show us and what belongs in the scope.',serviceItems,'/services/','p1-white'));
      steps.after(catalog('Fence options for North Central Indiana yards.','Compare what each material does for privacy, visibility, pets and care. The final combination depends on your property and the work you need.',fenceItems,'/fences/','p1-white'));
    }
    services?.remove();options?.remove();
    if(steps){
      steps.classList.add('area-steps-feature');
      const icons=['<path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/><path d="M17.7 16.7l-4.3 4.2a2 2 0 0 1 -2.8 0l-4.3 -4.2a8 8 0 1 1 11.4 0"/>','<path d="M3 6h18M3 12h18M3 18h18"/><path d="M7 3v6M17 9v6"/>','<path d="M8 12l3 3l5 -6"/><circle cx="12" cy="12" r="9"/>'];
      steps.querySelectorAll('.area-steps-grid article').forEach((article,i)=>article.insertAdjacentHTML('afterbegin',`<svg class="tabler-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[i]}</svg>`));
    }
  }

  if (path.includes('/kokomo-indiana-fence-company/')) {
    const place=find('Kokomo has more than one kind of yard');
    const figure=place?.querySelector('.kokomo-place-photo');
    const wrap=place?.querySelector('.wrap');
    if(wrap&&figure){
      const contents=document.createElement('div');contents.className='area-place-copy';
      [...wrap.children].filter(n=>n!==figure).forEach(n=>contents.append(n));
      wrap.replaceChildren(figure,contents);wrap.classList.add('area-place-layout');
      figure.querySelector('figcaption')?.remove();
    }
    const intro=all()[1];intro?.classList.add('city-intro-refined');
    const near=find('within Kokomo and nearby');
    near?.querySelector('.local-map > a')?.remove();
    near?.querySelector('.p1-neighbor-list > a')?.remove();
    near?.querySelectorAll('p').forEach(p=>{
      if(/These names help orient|not separate offices|claim that every address/i.test(p.textContent))p.textContent='We visit properties throughout Kokomo and nearby communities. Share your address and what you want to change; we’ll confirm the service area and discuss a fence plan that fits your yard.';
    });
    const prepare=find('what should you map before a Kokomo fence quote');
    const paragraphs=prepare?.querySelectorAll('.rich-two > div:first-child > p');
    if(paragraphs?.length>=2){
      paragraphs[0].textContent='Bring wide photos of the yard, a rough sketch of the fence line and the routes people or equipment use. Mark the view you want to screen, any old fence to remove and where a gate would make daily life easier.';
      paragraphs[1].textContent='Your quote should describe the proposed material, supports, gates and site work. If you have a survey or neighborhood guidance, bring it along so the layout conversation can start with the right property information.';
    }
  }

  if(path==='/company/about-us/'){
    const hero=main.querySelector('.page-hero,.p1-hero');
    hero?.classList.add('why-fence-hero');
    const heroImg=hero?.querySelector('img');if(heroImg){heroImg.src='/assets/gallery_vinyl.jpg';heroImg.alt='Finished vinyl fence around a residential yard';}
    const early=all()[1];
    early?.querySelector('img,figure')?.closest('figure,.visual')?.remove();
  }
  if(path==='/contact/'){
    const next=find('what happens after you reach out');
    next?.querySelector('.p1-call')?.remove();
    const share=find('what to share for a useful quote');share?.classList.add('contact-share-refined');
    if(faq && !main.querySelector('.contact-final-cta')){
      const cta=document.createElement('section');cta.className='p1-cta contact-final-cta';
      cta.innerHTML='<div class="wrap"><h2>Start with what your yard needs.</h2><p>Tell us the address and what you want to change. You can begin the request before choosing a material.</p><a class="button button-yellow" href="#quote-form">Request a Free Fence Quote</a></div>';
      faq.after(cta);
    }
  }

  // Answers are useful in the rendered HTML and are mirrored to FAQPage JSON-LD.
  // Each second paragraph tells the reader what to review for the specific question.
  const advice=(q,place)=>{
    const x=q.toLowerCase();
    if(/steel post example|foundation photo|installation photo|project photo|photograph/.test(x))return 'The image documents one project and helps you ask a more useful question about what supports your fence. Check the proposed post system, gate construction and included work in your own written scope.';
    if(/gate|opening|access|latch/.test(x))return 'Show the route and the widest item that must pass through it. Review clear width, swing, latch and the supporting posts together, then make those details part of the written scope.';
    if(/cost|price|estimate|quote/.test(x))return 'For a useful comparison, keep the fence line, height, material and gate count consistent. Ask which preparation, removal, supports and site conditions are included before judging a price on its own.';
    if(/permit|hoa|rule|property|boundary|line/.test(x))return 'Use the installation address, any survey or plot plan, and current neighborhood guidance to identify what needs review. The responsible local office can confirm requirements before the proposed line is final.';
    if(/repair|replac|damag|lean|panel|post/.test(x))return 'Photograph the full run and the adjoining posts as well as the visible problem. That context helps distinguish a focused fix from a larger replacement and makes the limits of the proposed work clear.';
    if(/clean|stain|maintain|care|weather/.test(x))return 'Identify the material and show both shaded and exposed sections in photos. Cleaning, existing wood staining and hardware care need different preparation, so agree on the condition and the work before treatment.';
    if(/pool|dog|pet|privacy|material|vinyl|wood|aluminum|chain/.test(x))return 'Start with the part of the yard you want to use and the view or movement you need to control. Compare height, openings, grade and gates on the same proposed line.';
    return `Share the ${place ? place + ' ' : ''}address, a few wide photographs and what you want the yard to do. The team can use those details to discuss suitable choices and a clear next step.`;
  };
  const place=path.match(/\/([a-z-]+)-indiana-fence-company\//)?.[1]?.replace(/-/g,' ')||'';
  main.querySelectorAll('.faq-unified details,.city-faq details').forEach(detail=>{
    const p=detail.querySelector('p');if(!p)return;
    const q=detail.querySelector('summary')?.textContent.trim()||'';
    let first=p.textContent.trim();
    const words=first.split(/\s+/).length;
    if(words<25){
      const extra=/quote|estimate|price|cost/i.test(q)?'A useful answer depends on the line, height, material, gates and site work proposed for the actual property.':'The answer depends on the actual fence, property conditions and what you want the space to do each day.';
      first+=' '+extra;
    }
    p.textContent=first;
    const second=document.createElement('p');second.textContent=advice(q,place);p.after(second);
  });
  const faqData=[...main.querySelectorAll('.faq-unified details,.city-faq details')].map(d=>({
    '@type':'Question',name:d.querySelector('summary')?.textContent.trim(),
    acceptedAnswer:{'@type':'Answer',text:[...d.querySelectorAll('p')].map(p=>p.textContent.trim()).join(' ')}
  })).filter(x=>x.name&&x.acceptedAnswer.text);
  if(faqData.length)document.querySelectorAll('script[type="application/ld+json"]').forEach(script=>{try{
    const data=JSON.parse(script.textContent);
    for(const node of data['@graph']||[data])if(node['@type']==='FAQPage')node.mainEntity=faqData;
    script.textContent=JSON.stringify(data);
  }catch(e){}});
  main.querySelectorAll('.area-catalog h2,.area-find-map h2,.contact-final-cta h2').forEach(h=>{
    if(h.querySelector('.yellow-accent'))return;
    const text=h.textContent.trim(),words=text.split(/\s+/),end=words.slice(-Math.min(3,words.length-1)).join(' ');
    h.replaceChildren(document.createTextNode(text.slice(0,-end.length)));
    const span=document.createElement('span');span.className='yellow-accent';span.textContent=end;h.append(span);
    h.classList.add('sitewide-heading');
  });
})();
