/* Review pass: quieter first view, accessible details, and varied section rhythm. */
(() => {
  const main=document.querySelector('#main'); if(!main)return;
  const path=location.pathname.replace(/\/+$/,'/')||'/';
  const isService=path.startsWith('/services/') && path!=='/services/';
  const isFence=/^\/fences\/(privacy|vinyl|wood|aluminum|chain-link)-fence\/$/.test(path);

  // Keep the owner's eight-part order. The interactive selector already covers
  // the external yard problem, so the older explanation is removed.
  if(path==='/'){
    [...main.querySelectorAll('section')].filter(s=>/yard problem shapes the fence plan/i.test(s.querySelector('h2')?.textContent||'')).forEach(s=>s.remove());
    const plan=main.querySelector('.home-plan');
    const heading=plan?.querySelector('h2');
    if(heading)heading.innerHTML='Three steps from questions to a <span class="yellow-accent">finished fence.</span>';
    const video=main.querySelector('.home-video-chapter');
    video?.classList.add('video-centered');
    video?.querySelector('.home-guide-video > .text-link')?.remove();
    main.querySelector('.section-faq-home .faq-layout > div > a')?.remove();
  }

  // Material preview cards remain links; the arrow makes the destination clear.
  main.querySelectorAll('.fence-preview-card small').forEach(el=>{
    el.textContent='Explore the fence details';
    el.parentElement.insertAdjacentHTML('afterend','<span class="preview-arrow" aria-hidden="true">↗</span>');
  });

  // Turn the whole card. The front carries the image, title and dimensions;
  // the back carries the description and the destination. Touch and keyboard
  // can turn the same card without requiring hover.
  function flip(card, image){
    if(card.classList.contains('full-flip-card'))return;
    const paragraph=card.classList.contains('fence-style-card')
      ?card.querySelector(':scope > div > p:not(.fence-size)')
      :card.querySelector(':scope > p, .p1-card-body > p, :scope > div > p');
    const title=card.querySelector('h3');
    if(!paragraph||!title)return;
    const titleText=title.textContent.trim();
    const originalLink=card.querySelector('a.text-link,a.button');
    const destination=originalLink?.getAttribute('href');
    const label=originalLink?.textContent.trim()||'';
    const size=card.querySelector('.fence-size')?.textContent.trim()||'';
    const imageEl=card.querySelector('img');
    const source=imageEl?.getAttribute('src')||(image?`/assets/${image}`:null);
    const alt=imageEl?.getAttribute('alt')||`${titleText} fence example`;
    const description=paragraph.textContent.trim();
    const front=document.createElement('div');front.className='flip-face flip-front';
    if(source)front.innerHTML=`<img src="${source}" alt="${alt}" loading="lazy"><div class="flip-front-label"><h3>${titleText}</h3>${size?`<p class="flip-size">${size}</p>`:''}<span class="flip-hint">See how it fits <span aria-hidden="true">↻</span></span></div>`;
    else front.innerHTML=`<div class="flip-front-label"><h3>${titleText}</h3><span class="flip-hint">See how it fits <span aria-hidden="true">↻</span></span></div>`;
    const back=document.createElement('div');back.className='flip-face flip-back';
    back.innerHTML=`<h3>${titleText}</h3><p>${description}</p>${destination?`<a class="button button-yellow flip-cta" href="${destination}">${label}</a>`:''}<span class="flip-return">Turn to front ↻</span>`;
    const inner=document.createElement('div');inner.className='flip-inner';inner.append(front,back);
    card.replaceChildren(inner);
    card.classList.add('full-flip-card');card.tabIndex=0;
    card.setAttribute('role','group');card.setAttribute('aria-label',`${titleText}. Press Enter to turn the card and read more`);
    card.setAttribute('aria-expanded','false');
    const toggle=()=>{const open=card.classList.toggle('is-flipped');card.setAttribute('aria-expanded',String(open));};
    card.addEventListener('click',e=>{if(e.target.closest('a'))return;toggle();});
    card.addEventListener('keydown',e=>{if(e.target!==card)return;if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle();}});
  }
  const photoFor=card=>{
    const text=(card.querySelector('h3')?.textContent||'').toLowerCase();
    if(/privacy|vinyl|screen/.test(text))return 'gallery_vinyl.jpg';
    if(/pet|dog|chain/.test(text))return 'chainlink.jpg';
    if(/pool|open view|aluminum/.test(text))return 'aluminum.jpg';
    if(/gate|access/.test(text))return 'gate-new.jpg';
    if(/post|foundation|support/.test(text))return 'foundation.jpg';
    if(/wood|board|stain|care/.test(text))return 'gallery_wood.jpg';
    if(/repair|damage/.test(text))return 'repair-new.jpg';
    if(/remov|replac/.test(text))return 'replacement-new.jpg';
    return 'services-new.jpg';
  };
  main.querySelectorAll('.p1-services-grid .p1-card,.p1-options-grid .p1-card').forEach(card=>flip(card));
  if(isService){
    main.querySelectorAll('.p1-section .p1-grid:not(.p1-services-grid):not(.p1-options-grid) .p1-card').forEach(card=>flip(card,photoFor(card)));
  }
  if(isFence){
    const insideIntro=main.querySelector('#inside-fence .fence-interactive-copy > p');
    if(insideIntro && /details are also listed below/i.test(insideIntro.textContent))
      insideIntro.textContent='Tap a plus sign to explore each part of the fence, then review the exact system in your quote.';
    const photos=['gallery_vinyl.jpg','gallery_wood.jpg','aluminum.jpg','chainlink.jpg'];
    main.querySelectorAll('.service-story .story-arc article').forEach((card,i)=>flip(card,photos[i%photos.length]));
    main.querySelectorAll('.fence-style-card').forEach(card=>flip(card));
    // Six text-heavy installation points become an image-led explorer.
    const six=main.querySelector('.service-six .six-grid');
    if(six){
      const points=[...six.querySelectorAll('article')].map(article=>[article.querySelector('h3')?.textContent.replace(/^0\d\s*/,''),article.querySelector('p')?.textContent]);
      const figure=main.querySelector('.service-six .six-photo');
      const image=figure?.querySelector('img');
      const src=image?.getAttribute('src'),alt=image?.getAttribute('alt');
      if(src){
        const visual=document.createElement('div');visual.className='spec-explorer';
        visual.innerHTML=`<div class="spec-image"><img src="${src}" alt="${alt}" loading="lazy"><div class="spec-points">${points.map(([h],i)=>`<button type="button" class="spec-point" data-spec="${i}" aria-expanded="false">${h}<span aria-hidden="true">+</span></button>`).join('')}</div><div class="spec-popover" role="status" hidden><button type="button" class="spec-close" aria-label="Close fence detail">×</button><h3></h3><p></p></div></div><p class="spec-caption">Explore the parts of the installation, then confirm the exact work in your quote.</p>`;
        main.querySelector('.service-six .six-layout')?.replaceWith(visual);
        const pop=visual.querySelector('.spec-popover');
        if(['/fences/privacy-fence/','/fences/vinyl-fence/','/fences/wood-fence/','/fences/aluminum-fence/','/fences/chain-link-fence/'].includes(path)) visual.querySelectorAll('.spec-point').forEach((button,index)=>{
          button.dataset.title=points[index][0];
          button.dataset.description=points[index][1];
        });
        visual.querySelectorAll('.spec-point').forEach(button=>button.addEventListener('click',()=>{
          const index=Number(button.dataset.spec),open=button.getAttribute('aria-expanded')==='true';
          visual.querySelectorAll('.spec-point').forEach(b=>b.setAttribute('aria-expanded','false'));
          if(open){pop.hidden=true;return;}
          pop.querySelector('h3').textContent=points[index][0];pop.querySelector('p').textContent=points[index][1];
          pop.hidden=false;button.setAttribute('aria-expanded','true');
        }));
        visual.querySelector('.spec-close').addEventListener('click',()=>{pop.hidden=true;visual.querySelectorAll('.spec-point').forEach(b=>b.setAttribute('aria-expanded','false'));});
        visual.addEventListener('keydown',e=>{if(e.key==='Escape')visual.querySelector('.spec-close').click();});
        main.querySelector('.service-six .six-intro')?.insertAdjacentHTML('beforeend','<a class="button button-blue" href="/contact/">Request a Free Fence Quote</a>');
      }
    }
    const fenceDetails = main.querySelector('.fence-detail-list');
    if (fenceDetails && ['/fences/privacy-fence/','/fences/vinyl-fence/','/fences/wood-fence/','/fences/aluminum-fence/','/fences/chain-link-fence/'].includes(path)) fenceDetails.hidden = true;
    else fenceDetails?.remove();
    // Repeated privacy planning and service-area content belong in one chapter.
    const where=[...main.querySelectorAll('section')].find(s=>/where we work/i.test(s.querySelector('h2')?.textContent||''));
    main.querySelector('.service-area-links')?.remove();
  }

  // The closing section carries the quote action. FAQs focus on answers.
  const faqTopic=()=>{
    if(path==='/')return 'starting a fence project';
    if(path==='/compare-fences/')return 'comparing fences';
    if(path==='/company/about-us/')return 'Ideal Fence';
    if(path==='/contact/')return 'requesting a fence quote';
    if(path==='/resources/photo-gallery/')return 'our fence projects';
    if(path==='/indiana-fence-company/')return 'our service area';
    if(isService)return ({'fence-installation':'fence installation','fence-replacement-removal':'fence replacement and removal','gate-installation-replacement':'gate installation and replacement','fence-repair':'fence repair','fence-cleaning-staining-maintenance':'fence cleaning, staining and maintenance'})[path.split('/')[2]]||'fence services';
    if(isFence)return ({'privacy-fence':'privacy fencing','vinyl-fence':'vinyl fencing','wood-fence':'wood fencing','aluminum-fence':'aluminum fencing','chain-link-fence':'chain-link fencing'})[path.split('/')[2]]||'fence options';
    const city=path.match(/\/([a-z-]+)-indiana-fence-company\/$/)?.[1];
    return city?`${city.replace(/-/g,' ')} fence services`:'fence planning';
  };
  const topic=faqTopic();
  main.querySelectorAll('.accordion,.p1-faq,.rich-faq').forEach(list=>{
    const section=list.closest('section');if(!section||section.classList.contains('faq-unified'))return;
    section.classList.add('faq-unified');
    const h=section.querySelector('h2');
    if(h)h.textContent=path==='/'?'Frequently asked questions.':`Frequently asked questions about ${topic}.`;
    if(h && h.textContent.length<53)section.classList.add('faq-short');
    const heading=h?.closest('.section-header,.p1-heading,.faq-layout > div,.hub-section-heading')||h?.parentElement;
    if(heading){[...heading.children].filter(el=>el.tagName==='P').forEach(el=>el.remove());}
    section.querySelector('.faq-quote-action')?.remove();
  });

  // Restore an actual map to every broad service-area chapter.
  const where=[...main.querySelectorAll('section')].filter(s=>/where we work/i.test(s.querySelector('h2')?.textContent||''));
  where.forEach(section=>{
    if(section.querySelector('.local-map'))return;
    section.classList.add('with-area-map');
    const map=document.createElement('div');map.className='local-map';
    map.innerHTML='<iframe title="Map of Kokomo and North Central Indiana service area" src="https://www.google.com/maps?q=Kokomo%2C%20Indiana&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe><a href="https://www.google.com/maps/place/Kokomo,+IN/" target="_blank" rel="noopener noreferrer">Open the Kokomo area map</a>';
    section.querySelector('.wrap')?.append(map);
    const cityGrid=section.querySelector('.p1-city-grid');
    if(cityGrid && cityGrid.querySelectorAll('a').length===11)cityGrid.insertAdjacentHTML('beforeend','<a href="/contact/">Tell us where you are <span aria-hidden="true">↗</span></a>');
  });
  if(isFence){
    const section=where[0],faq=main.querySelector('.faq-unified');
    if(section&&faq)section.remove(),faq.before(section);
  }

  // Why Ideal and quote pages need editorial sections, not successive card grids.
  if(path==='/company/about-us/'){
    const why=[...main.querySelectorAll('section')].find(s=>/why homeowners choose ideal fence/i.test(s.querySelector('h2')?.textContent||''));
    if(why){why.classList.add('why-editorial');why.querySelector('.p1-grid')?.insertAdjacentHTML('beforebegin','<figure class="why-editorial-photo"><img src="/assets/owners.webp" alt="James and Monica, the Ideal Fence owner operators" loading="lazy"></figure>');}
    const proposal=[...main.querySelectorAll('section')].find(s=>/what a useful proposal makes clear/i.test(s.querySelector('h2')?.textContent||''));
    proposal?.classList.add('proposal-timeline');
  }
  if(path==='/compare-fences/'){
    const table=main.querySelector('.comparison');
    table?.classList.add('comparison-visual');
    const marks=['◌','◧','◇','↔'];
    table?.querySelectorAll('tbody tr').forEach((row,i)=>row.querySelector('td')?.insertAdjacentHTML('afterbegin',`<span class="compare-icon" aria-hidden="true">${marks[i%marks.length]}</span>`));
  }
  if(path==='/contact/'){
    const share=[...main.querySelectorAll('section')].find(s=>/what to share for a useful quote/i.test(s.querySelector('h2')?.textContent||''));
    if(share){share.classList.add('contact-editorial');share.querySelector('.p1-grid')?.insertAdjacentHTML('beforebegin','<figure><img src="/assets/contact-new.jpg" alt="Fence project conversation with the Ideal Fence team" loading="lazy"></figure>');}
    const next=[...main.querySelectorAll('section')].find(s=>/what happens after you reach out/i.test(s.querySelector('h2')?.textContent||''));
    next?.classList.add('contact-timeline');
  }

  // One deliberate brand-yellow accent in major headings, with a high-contrast
  // treatment on pale surfaces. Keep the original wording and punctuation.
  const phrases=['finished fence','Ideal Fence','your yard','the fence','the job','with confidence','fence installation','your fence','your life','your quote'];
  main.querySelectorAll('h2').forEach(h=>{
    if(h.querySelector('.yellow-accent')||h.closest('.faq-unified'))return;
    const value=h.textContent.trim();
    const bare=value.replace(/[.!?]$/,'');
    const phrase=phrases.find(p=>bare.toLowerCase().endsWith(p.toLowerCase()));
    if(!phrase)return;
    const at=bare.length-phrase.length;
    const accent=document.createElement('span');accent.className='yellow-accent';accent.textContent=value.slice(at);
    h.replaceChildren(document.createTextNode(value.slice(0,at)),accent);
  });
})();
