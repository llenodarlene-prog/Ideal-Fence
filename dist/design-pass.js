/* Editorial layout and local navigation pass for the review mockup. */
(() => {
  const path=location.pathname.replace(/\/+$/,'/')||'/';
  const main=document.querySelector('#main'); if(!main)return;
  const map=(place,title)=>`<div class="local-map"><iframe title="Map of ${title}" src="https://maps.google.com/maps?q=${encodeURIComponent(place)}&z=11&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}" target="_blank" rel="noopener">Open ${title} in Google Maps</a></div>`;
  const areaData={
    kokomo:{label:'Kokomo Neighborhoods',names:['Indian Heights','Old Silk Stocking','Terrace Meadows','Downtown Kokomo'],url:'https://www.realtor.com/local/market/indiana/howard-county/kokomo'},
    tipton:{label:'Tipton County Townships',names:['Cicero Township','Jefferson Township','Liberty Township'],url:'https://www.stats.indiana.edu/maptools/maps/boundary/townships-2020/townships-2020-Tipton.pdf'},
    marion:{label:'Marion Neighborhoods',names:['Bend of the River','Historic Marion','Sunnycrest / Westlea','Center City'],url:'https://cityofmarion.in.gov/government/departments/city-development/neighborhood-associations'},
    frankfort:{label:'Frankfort Neighborhoods',names:['Brookside Addition','Eastwood Addition','North Meadows Addition','Southridge'],url:'https://www.livingplaces.com/IN/Clinton_County/Frankfort_City.html'},
    westfield:{label:'Westfield Districts and Areas',names:['Downtown Westfield','Grand Junction District','Grand Park Area'],url:'https://westfieldin.gov/596/Riverfront-Liquor-Licenses'},
    noblesville:{label:'Noblesville Districts and Areas',names:['Historic Downtown','West Gateway','White River Corridor'],url:'https://www.noblesville.in.gov/288/Noblesville-West-Gateway-Project'},
    greentown:{label:'Greentown and Eastern Howard County',names:['Greentown Town Limits','Eastern Howard County'],url:'https://www.greentownindiana.org/'},
    russiaville:{label:'Russiaville Area References',names:['Russiaville Town Limits','Honey Creek Township','Monroe Township'],url:'https://www.townofrussiaville.com/volunteer-fire-and-ambulance-depart'},
    sharpsville:{label:'Sharpsville and Its Township',names:['Sharpsville Town Limits','Liberty Township'],url:'https://www.stats.indiana.edu/maptools/maps/boundary/townships-2020/townships-2020-Tipton.pdf'},
    galveston:{label:'Galveston and Its Township',names:['Galveston Town Limits','Jackson Township'],url:'https://www.in.gov/towns/galveston/about/'},
    walton:{label:'Walton and Its Township',names:['Walton Town Limits','Tipton Township'],url:'https://www.in.gov/towns/walton/about/'}
  };
  const city=path.match(/^\/indiana-fence-company\/([a-z-]+)-indiana-fence-company\/$/)?.[1];
  const cityName=city&&window.locationPages?.[city]?.name;
  const contextPhoto=city==='tipton'?'replacement-new.jpg':city&&window.locationPages?.[city]?.image;
  if(cityName){
    if(city==='tipton'){
      const secondary=main.querySelector('.rich-photo img[src$="tipton.jpg"]');
      if(secondary){secondary.src='/assets/maintenance-new.jpg';secondary.alt='Stained privacy fence as another material example';}
    }
    const local=main.querySelector('.editorial-section.tone-blue');
    if(local&&contextPhoto){
      local.classList.add('city-visual-plan');
      const head=local.querySelector('.section-header');
      head?.insertAdjacentHTML('afterend',`<figure class="city-plan-photo"><img src="/assets/${contextPhoto}" alt="Fence and yard example for ${cityName} planning" loading="lazy"><figcaption>Material or project imagery. The address determines the actual design.</figcaption></figure>`);
    }
    const area=areaData[city];
    const neighbor=main.querySelector('.p1-neighborhood');
    if(neighbor&&area){
      neighbor.closest('.p1-section').classList.add('p1-local-neighbor');
      neighbor.insertAdjacentHTML('beforeend',`<div class="p1-neighbor-list"><h3>${area.label}</h3><p>These names help orient a property conversation; they are not separate offices or a claim that every address is in the service area.</p><ul>${area.names.map(n=>`<li>${n}</li>`).join('')}</ul><a href="${area.url}" target="_blank" rel="noopener">View Geographic Reference</a></div>`);
      neighbor.insertAdjacentHTML('afterend',map(cityName+', Indiana',cityName+', Indiana'));
    }
  }
  main.querySelectorAll('.p1-section').forEach(section=>{
    const title=section.querySelector('.p1-heading h2')?.textContent.trim();
    if(/^What .+ Can Cover$/.test(title||''))section.classList.add('p1-scope');
    if(title==='Where We Work'){
      section.classList.add('p1-work-map');
      section.querySelector('.p1-city-grid')?.insertAdjacentHTML('afterend',map('500 Reynolds Drive, Kokomo, Indiana','Ideal Fence and North Central Indiana'));
    }
  });
  if(path==='/indiana-fence-company/'){
    const grid=main.querySelector('.city-grid');
    grid?.insertAdjacentHTML('afterend',`<div class="area-hub-map">${map('500 Reynolds Drive, Kokomo, Indiana','Ideal Fence Service Area')}</div>`);
  }
  // Keep questions directly beneath the FAQ title and introduction.
  if(path==='/compare-fences/'){
    const hero=main.querySelector('.page-hero');
    hero?.classList.add('photo-page','compare-photo-hero');
    hero?.insertAdjacentHTML('afterbegin','<img src="/assets/compare-new.jpg" alt="Ornamental fence beside a landscaped yard" fetchpriority="high">');
    const comparisonPhoto=main.querySelector('.split .visual img[src$="tipton.jpg"]');
    if(comparisonPhoto){comparisonPhoto.src='/assets/replacement-new.jpg';comparisonPhoto.alt='Privacy fence in a residential yard';}
    const accordion=main.querySelector('.accordion');
    accordion?.closest('.split')?.classList.add('faq-stacked');
  }
  const faqHeadings={
    '/':'Frequently Asked Questions About Ideal Fence',
    '/compare-fences/':'Frequently Asked Questions About Comparing Fences',
    '/resources/photo-gallery/':'Frequently Asked Questions About Our Fence Projects',
    '/company/about-us/':'Frequently Asked Questions About Ideal Fence',
    '/indiana-fence-company/':'Frequently Asked Questions About Our Service Area',
    '/contact/':'Frequently Asked Questions About Requesting a Fence Quote',
    '/fences/':'Frequently Asked Questions About Fence Options'
  };
  let title=faqHeadings[path];
  if(cityName)title=`Frequently Asked Questions About ${cityName} Fence Services`;
  const fence=path.match(/^\/fences\/(privacy-fence|vinyl-fence|wood-fence|aluminum-fence|chain-link-fence)\/$/)?.[1];
  if(fence)title=`Frequently Asked Questions About ${fence.replace(/-/g,' ')}s`;
  if(/^\/services\//.test(path)) title=main.querySelector('.p1-faq')?.closest('.p1-section')?.querySelector('h2')?.textContent || title;
  const list=main.querySelector('.p1-faq, .rich-faq, .accordion');
  const faqSection=list?.closest('section');
  if(title&&faqSection){
    const heading=faqSection.querySelector('h2'); if(heading)heading.textContent=title;
    faqSection.classList.add('faq-section-redesign');
  }
  if(path==='/company/about-us/'){
    const hero=main.querySelector('.page-hero');
    hero?.classList.add('photo-page','trust-hero');
    hero?.insertAdjacentHTML('afterbegin','<img src="/assets/owners.webp" alt="James and Monica of Ideal Fence" fetchpriority="high">');
    const intro=main.querySelector('.split.reverse');
    const introPhoto=intro?.querySelector('.visual img');
    if(introPhoto){introPhoto.src='/assets/foundation.jpg';introPhoto.alt='Steel post foundation during an Ideal Fence installation';}
    intro?.querySelector('p.lead')?.insertAdjacentHTML('afterend','<p>When you tell James and Monica what is happening in your yard, the conversation can move from a preferred look to a useful plan: where the fence goes, what the gate needs to admit and which post system is specified. That is what makes the proposal easier to compare and the finished space easier to use.</p><p>Ideal Fence has served this part of Indiana since 2001. Ask to see the material, support, access and site preparation written for your property before work begins.</p>');
    const offer=main.querySelector('.p1-section .p1-services-grid')?.closest('.p1-section');
    offer?.classList.add('p1-offer-feature');
  }
  if(path==='/contact/'){
    const hero=main.querySelector('.page-hero');
    hero?.classList.add('photo-page','contact-photo-hero');
    hero?.insertAdjacentHTML('afterbegin','<img src="/assets/contact-new.jpg" alt="Residential white fence and gate" fetchpriority="high">');
    const realConcern=[...main.querySelectorAll('section')].find(s=>s.querySelector('h2')?.textContent.includes('A Clearer Conversation Starts'));
    if(realConcern){
      realConcern.classList.add('concern-visual');
      realConcern.querySelector('.wrap')?.insertAdjacentHTML('beforeend','<figure><img src="/assets/gate-new.jpg" alt="Fence and gate example for planning access" loading="lazy"><figcaption>A photo of the area you want to change helps explain the real concern.</figcaption></figure>');
      realConcern.insertAdjacentHTML('afterend',`<section class="contact-people"><div class="wrap"><img src="/assets/owners.webp" alt="James and Monica, Ideal Fence owner operators" loading="lazy"><div><h2>Talk With James and Monica’s Kokomo Team</h2><p>A quote starts with a person listening to what is not working in your yard. Share the view you want screened, the gate that needs attention or the fence you hope to replace. The team can explain what to inspect, what the proposed work includes and what to do next.</p><a class="text-link" href="/company/about-us/">Meet Ideal Fence</a></div></div></section><section class="contact-gallery"><div class="wrap"><div class="p1-heading"><h2>See the Kind of Work We Discuss</h2><p>These selected project and material images can help you point to a look or detail. Your own property and written scope determine the final work.</p><a class="text-link" href="/resources/photo-gallery/">Explore Our Work</a></div><div class="contact-gallery-grid"><figure><img src="/assets/frankfort.jpg" alt="Gray vinyl fence example" loading="lazy"><figcaption>Vinyl privacy</figcaption></figure><figure><img src="/assets/maintenance-new.jpg" alt="Dark stained wood fence example" loading="lazy"><figcaption>Wood privacy</figcaption></figure><figure><img src="/assets/foundation.jpg" alt="Post foundation installation example" loading="lazy"><figcaption>Support beneath the finish</figcaption></figure></div></div></section>`);
    }
  }
})();
