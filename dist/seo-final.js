/* Final rendered SEO layer for the review mockup. Keep noindex until production launch. */
(() => {
  const main = document.querySelector('#main');
  if (!main) return;
  const base = 'https://ideal-fence-experience-mockup.darleneaberin760920.chatgpt.site';
  const path = location.pathname.replace(/\/+$/, '/') || '/';
  const url = base + path;
  const description = document.querySelector('meta[name="description"]')?.content.trim() || '';
  const heading = main.querySelector('h1')?.textContent.trim();
  const setMeta = (selector, attrs, content) => {
    let el = document.head.querySelector(selector);
    if (!el) { el = document.createElement('meta'); Object.entries(attrs).forEach(([key,value]) => el.setAttribute(key,value)); document.head.append(el); }
    el.content = content;
  };
  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.append(canonical); }
  canonical.href = url;
  setMeta('meta[property="og:title"]', {property:'og:title'}, document.title);
  setMeta('meta[property="og:description"]', {property:'og:description'}, description);
  setMeta('meta[property="og:url"]', {property:'og:url'}, url);
  setMeta('meta[property="og:type"]', {property:'og:type'}, 'website');
  setMeta('meta[property="og:site_name"]', {property:'og:site_name'}, 'Ideal Fence');
  setMeta('meta[name="twitter:card"]', {name:'twitter:card'}, 'summary_large_image');
  setMeta('meta[name="twitter:title"]', {name:'twitter:title'}, document.title);
  setMeta('meta[name="twitter:description"]', {name:'twitter:description'}, description);

  const image = path.startsWith('/indiana-fence-company/') ? 'services-new.jpg' :
    path.startsWith('/services/') ? 'installation-new.webp' :
    path.startsWith('/fences/') ? 'vinyl.jpg' :
    path.startsWith('/company/') ? 'owners.webp' :
    path.startsWith('/contact/') ? 'contact-new.jpg' : 'hero.jpg';
  setMeta('meta[property="og:image"]', {property:'og:image'}, base + '/assets/' + image);
  setMeta('meta[name="twitter:image"]', {name:'twitter:image'}, base + '/assets/' + image);

  const businessId = 'https://idealfencellc.com/#business';
  const business = {'@type':'HomeAndConstructionBusiness','@id':businessId,name:'Ideal Fence LLC',url:'https://idealfencellc.com/',telephone:'+1-765-434-6170',email:'sales@idealfencellc.com',sameAs:['https://maps.google.com/?cid=8844115001650385511'],address:{'@type':'PostalAddress',streetAddress:'500 Reynolds Drive',addressLocality:'Kokomo',addressRegion:'IN',postalCode:'46902',addressCountry:'US'}};
  const pageType = path==='/resources/photo-gallery/' ? 'CollectionPage' : path==='/company/about-us/' ? 'AboutPage' : path==='/contact/' ? 'ContactPage' : 'WebPage';
  const page = {'@type':pageType,'@id':url+'#webpage',url,name:document.title,description,isPartOf:{'@id':base+'/#website'},about:{'@id':businessId}};
  const graph = [business,{'@type':'WebSite','@id':base+'/#website',url:base+'/',name:'Ideal Fence'},page];

  const crumbs = [...main.querySelectorAll('.breadcrumbs a,.breadcrumbs [aria-current="page"]')].map((el,i) => ({'@type':'ListItem',position:i+1,name:el.textContent.trim(),item:el.tagName==='A' ? base + new URL(el.href,base).pathname : url}));
  if (crumbs.length>1) graph.push({'@type':'BreadcrumbList','@id':url+'#breadcrumbs',itemListElement:crumbs});

  const citySlug = path.match(/^\/indiana-fence-company\/([a-z-]+)-indiana-fence-company\/$/)?.[1];
  const city = citySlug && citySlug.replace(/(^|-)[a-z]/g,x=>x.replace('-','').toUpperCase());
  const serviceSlug = path.match(/^\/services\/([a-z-]+)\/$/)?.[1];
  const fenceSlug = path.match(/^\/fences\/([a-z-]+)\/$/)?.[1];
  if (city || serviceSlug || fenceSlug) {
    const type = city ? 'Residential fence services' : serviceSlug ? serviceSlug.replace(/-/g,' ') : fenceSlug.replace(/-/g,' ');
    const area = city || 'Kokomo';
    graph.push({'@type':'Service','@id':url+'#service',name:heading || document.title,serviceType:type,description,provider:{'@id':businessId},areaServed:{'@type':'City',name:area+', Indiana'},url});
  }
  const faq = [...main.querySelectorAll('.faq-unified details,.city-faq details,.section-faq-home details')].map(d => ({'@type':'Question',name:d.querySelector('summary')?.textContent.replace(/[+−]/g,'').trim(),acceptedAnswer:{'@type':'Answer',text:d.querySelector('p')?.textContent.trim()}})).filter(q=>q.name&&q.acceptedAnswer.text);
  if (faq.length) graph.push({'@type':'FAQPage','@id':url+'#faq',mainEntity:faq});
  document.querySelectorAll('script[type="application/ld+json"]').forEach(s=>s.remove());
  const structured=document.createElement('script'); structured.type='application/ld+json'; structured.id='page-schema';
  structured.textContent=JSON.stringify({'@context':'https://schema.org','@graph':graph}); document.head.append(structured);
})();
