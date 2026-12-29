/* Material-specific style guides and accessible fence detail explorers. */
(() => {
  const path=location.pathname.replace(/\/+$/,'/')||'/';
  const key=path.match(/^\/fences\/(privacy-fence|vinyl-fence|wood-fence|aluminum-fence|chain-link-fence)\/?$/)?.[1];
  if(!key && path!=='/' && path!=='/fences/')return;
  const main=document.querySelector('#main');
  const entry=key?main?.querySelector('.service-six'):null;
  if(key && !entry)return;
  const styles={
    'vinyl-fence':{
      heading:'Find a Vinyl Style for Your Yard',
      intro:'The panel layout changes how much you can see through the fence. Compare these illustrated sections, then plan height, gates and the actual product for your property.',
      cards:[
        ['Privacy','8′ wide × 6′ tall','A solid panel screens the patio or gathering space. Check the view from higher ground as well as directly through the fence.','white-vinyl-privacy-8ft-wide-6ft-tall-blue.webp'],
        ['Spindle Top','8′ wide × 6′ tall','A solid lower panel creates a backdrop, while the open top adds detail and lets light and views through above it.','white-vinyl-spindle-top-8ft-wide-6ft-tall-blue.webp'],
        ['Semi-Privacy','8′ wide × 6′ tall','Gaps between vertical pickets balance screening and openness. Look through a sample from several angles.','white-vinyl-semi-privacy-8ft-wide-6ft-tall-blue.webp'],
        ['Smooth Top Picket','8′ wide × 4′ tall','Spaced pickets below a level top rail frame a lawn without closing the view. Check openings if pets are part of the plan.','white-vinyl-smooth-top-picket-8ft-wide-4ft-tall-blue.webp'],
        ['Classic Picket','8′ wide × 4′ tall','Pickets extend above the upper rail for a traditional front-yard or garden edge with an open view.','white-vinyl-classic-picket-8ft-wide-4ft-tall-blue.webp'],
        ['Scalloped Picket','8′ wide × 4′ tall at the ends','The picket tops dip toward the middle for a softer outline. The open spacing keeps the yard visible.','white-vinyl-scalloped-picket-8ft-wide-4ft-tall-blue.webp']
      ],
      note:'Tan and Adobe may also be available in selected vinyl styles. Confirm samples, color, dimensions and product availability in the quote.'
    },
    'wood-fence':{
      heading:'Compare Cedar Board Patterns',
      intro:'Board arrangement changes privacy and the view from each side. These illustrated sections offer starting points for a conversation about species, dimensions, gates and finish care.',
      cards:[
        ['Privacy','8′ wide × 6′ tall','Side-by-side boards create a straightforward screen. Small gaps may change as natural wood dries and weathers.','cedar-privacy-8ft-wide-6ft-tall.webp'],
        ['Board On Board Privacy','8′ wide × 6′ tall','Overlapping boards help screen spaces between boards and add depth. Compare the view from both sides.','cedar-board-on-board-privacy-8ft-wide-6ft-tall.webp'],
        ['Spaced Picket','8′ wide × 4′ tall','A defined garden or yard edge that leaves the view open. Review openings for pets and children.','cedar-spaced-picket-8ft-wide-4ft-tall.webp'],
        ['Scalloped Picket','8′ wide × 4′ tall at the ends','A gently curved picket line gives an open front boundary a decorative shape.','cedar-scalloped-picket-8ft-wide-4ft-tall.webp'],
        ['Horizontal','6′ wide × 6′ tall','Long cedar boards create a clean line. Discuss support spacing, corners and how gaps may change with weather.','cedar-horizontal-privacy-fence-6ft-wide-6ft-tall.webp'],
        ['Horizontal Board On Board','6′ wide × 6′ tall','Overlapping horizontal boards bring a layered face to a contemporary pattern. Compare material and support needs.','cedar-horizontal-board-on-board-6ft-wide-6ft-tall.webp']
      ],
      note:'Wood styles are illustrations. Ask about current board options, species, stain, dimensions and the finished view from each side.'
    },
    'aluminum-fence':{
      heading:'See How Height Changes the Open Boundary',
      intro:'These three illustrations compare the same black ornamental aluminum smooth-top, three-rail design at different heights. The open view remains, while the profile and planning needs change.',
      cards:[
        ['Three Rail Smooth Top: 4′','6′ wide × 4′ tall','A lower profile frames a lawn or garden. Review picket openings, bottom clearance and gate access.','black-aluminum-three-rail-smooth-top-6ft-wide-4ft-tall.webp'],
        ['Three Rail Smooth Top: 5′','6′ wide × 5′ tall','A middle height keeps the view open. Compare it against pets, grade changes and everyday use.','black-aluminum-three-rail-smooth-top-6ft-wide-5ft-tall.webp'],
        ['Three Rail Smooth Top: 6′','6′ wide × 6′ tall','A taller vertical profile still shows the landscape. Plan the posts, gates and property requirements together.','black-aluminum-three-rail-smooth-top-6ft-wide-6ft-tall.webp']
      ],
      note:'Ask about flat-top or decorative details and closer lower picket spacing if relevant. Confirm product availability and any pool-barrier requirements for your address.'
    },
    'chain-link-fence':{
      heading:'Compare the Parts of a Chain-Link Plan',
      intro:'The live Ideal Fence page distinguishes finish, mesh and layout rather than naming fixed panel styles. Use these real project photos to compare what the complete fence may need.',
      cards:[
        ['Black-Coated Finish','Finish and framework','A dark finish reads differently against grass and buildings. Confirm which rails, posts, mesh and gates share that finish.','black-chain-link-fence-sidewalk-driveway.jpg'],
        ['Boundary and Corners','Line and grade','Plan ends, corners and any change in grade. The location of each opening affects both access and support.','black-chain-link-fence-corner-driveway.jpg'],
        ['Gate Access','Opening and hardware','A walk gate and wider equipment entrance require different openings. Review swing, ground clearance and supports.','black-chain-link-walk-gate-street.jpg']
      ],
      note:'Galvanized-finish components are another option to discuss. Confirm mesh opening, wire size, height, coating and current availability in the written quote.'
    },
    'privacy-fence':{
      heading:'Choose How Your Fence Screens the Yard',
      intro:'Privacy is a result of the actual sightline, height and board or panel arrangement. Compare a solid vinyl section with a natural cedar section before choosing the line and gates.',
      cards:[
        ['Solid Vinyl Privacy','8′ wide × 6′ tall illustration','Close-fitting panels create a consistent backdrop. Check the view from the patio and from higher neighboring ground.','white-vinyl-privacy-8ft-wide-6ft-tall-blue.webp'],
        ['Cedar Privacy','8′ wide × 6′ tall illustration','Side-by-side boards bring a natural face. Wood movement and weather may change small gaps over time.','cedar-privacy-8ft-wide-6ft-tall.webp'],
        ['Board On Board Cedar','8′ wide × 6′ tall illustration','Overlapping boards help screen the line between boards. Review the finished appearance on both sides.','cedar-board-on-board-privacy-8ft-wide-6ft-tall.webp']
      ],
      note:'The best privacy plan starts with the place you want screened. Confirm the final material, height, openings, gate and maintenance needs with Ideal.'
    }
  };
  const guides={
    'vinyl-fence':{
      heading:'Look Inside a Vinyl Fence',image:'vinyl-steel-post-cutaway.webp',
      alt:'Illustrated vinyl fence cutaway showing sleeve, brackets and galvanized steel post extending below ground',
      caption:'Ideal Fence illustration of a pictured 8′ section with 6′ vinyl posts. Dimensions are illustrative; confirm the specified system for your property.',
      points:[
        [22.5,40,'White Vinyl Sleeve','The 5″ × 5″ sleeve gives the post its finished appearance around the galvanized steel support.'],
        [76,28.5,'Upper Bracket','The upper bracket secures the illustrated sleeve to the steel support. Ask how the proposed system handles connections.'],
        [76,44,'Galvanized Steel Post','The pictured 8′ steel post extends 4′ above ground and 4′ below, inside the 6′ vinyl post.'],
        [76,56.8,'Lower Bracket','A lower bracket holds the sleeve near the base of this illustrated assembly.'],
        [76,81,'Driven Foundation','The illustrated steel post continues 4′ below ground. Ground and gate details should be confirmed for your project.']
      ],
      photos:true
    },
    'wood-fence':{
      heading:'Explore a Cedar Fence Section',image:'wood-component-guide.svg',
      alt:'Illustrative cedar fence component diagram showing boards, rails, posts and underground support',
      caption:'Illustrative component guide. Confirm the board, rail and foundation specification in the written proposal.',
      points:[
        [25,41,'Board Pattern','Closely placed vertical boards help screen the view. Compare side-by-side with overlapping layouts.'],
        [50,52,'Rail and Fastening','Rails connect the visible boards to the support system. Ask about their number, placement and fasteners.'],
        [91,34,'Post Support','Ideal Fence describes galvanized steel foundation posts for wood fencing. Confirm how the proposed wood section attaches.'],
        [91,82,'Driven Foundation','The illustrated support continues beneath the surface. Ideal describes a four-foot driven steel post foundation for wood; confirm the scope for your site.'],
        [50,68,'Ground Gap','A slope can change the space below the boards. Review this detail if privacy or pet containment matters.']
      ]
    },
    'aluminum-fence':{
      heading:'Explore an Aluminum Fence Section',image:'aluminum-component-guide.svg',
      alt:'Illustrative ornamental aluminum fence component diagram with pickets, rails and underground posts',
      caption:'Illustrative component guide, not a measured installation diagram. Confirm the selected panel, gates and foundation.',
      points:[
        [52,26,'Smooth Top and Rails','Rail placement creates the horizontal profile. Compare the selected height and rail design.'],
        [39,50,'Picket Openings','An open view also means openings. Compare spacing, lower gaps and gate details for pets or pool planning.'],
        [91,42,'I-Beam Post','Ideal Fence describes driven aluminum I-beam posts for this system. Confirm the foundation at your site.'],
        [91,81,'Driven Foundation','Ideal describes its aluminum I-beam posts driven three feet into the ground. Confirm the specified installation for your address.'],
        [52,66,'Grade and Clearance','The bottom gap changes along slopes. Plan transitions with the proposed panel and gate configuration.']
      ]
    },
    'chain-link-fence':{
      heading:'Explore a Chain-Link Fence',image:'chain-link-component-guide.svg',
      alt:'Illustrative chain-link component diagram showing mesh, rails, posts and underground foundation',
      caption:'Illustrative component guide, not a measured project image. Confirm mesh, finish, supports and installation details.',
      points:[
        [50,43,'Mesh and Finish','Confirm wire size, mesh opening and finish rather than choosing from the overall appearance alone.'],
        [72,20,'Top Framework','Ask which rails, fittings and coating are included across the entire run.'],
        [91,46,'Posts and Corners','Straight-run, corner, end and gate supports have different jobs. Review their placement on the plan.'],
        [91,83,'Driven Foundation','Ideal describes a four-foot driven galvanized steel post foundation for chain-link. Confirm the specified support for your site.'],
        [58,66,'Bottom Clearance','Check ground changes and gaps, especially when the fence is meant for a dog.']
      ]
    },
    'privacy-fence':{
      heading:'Explore the Privacy Fence Plan',image:'white-vinyl-privacy-8ft-wide-6ft-tall-blue.webp',
      alt:'Illustration of a solid vinyl privacy fence section with posts and a full-height panel',
      caption:'Vinyl privacy illustration. Cedar and other layouts have different board and support details.',
      points:[
        [44,39,'Sightline and Panel','Start with the view into the patio or yard. A solid panel screens through the fence, but height and grade determine the result.'],
        [86,36,'Post and Corners','The fence line needs support at corners and gate openings. Ask which foundation is specified for the chosen material.'],
        [53,78,'Ground Transition','A stepped or sloped line can create a gap below the panel. Review it from both sides.'],
        [20,53,'Material Choice','Compare solid vinyl with cedar privacy or overlapping wood boards on the same layout and care expectations.']
      ]
    }
  };
  function renderInteractive(section,g){
    section.innerHTML=`<div class="wrap fence-interactive-grid"><div class="fence-interactive-copy"><h2>${g.heading}</h2><p>Select a plus sign to see how each part affects the fence plan. The details are also listed below the illustration.</p>${g.photos?'<details class="fence-install-photos"><summary>See the installation photos</summary><div><figure><img src="/assets/vinyl-steel-post-brackets-installation.jpeg" alt="Steel fence foundation posts and brackets before vinyl sleeves were installed" loading="lazy"><figcaption>Steel posts and brackets before the sleeves.</figcaption></figure><figure><img src="/assets/vinyl-post-sleeve-installation.jpeg" alt="White vinyl sleeves installed over the steel post system" loading="lazy"><figcaption>Sleeves fitted over the support system.</figcaption></figure></div></details>':''}<a class="button button-blue" href="/contact/">Request a Free Fence Quote</a></div><figure class="fence-diagram"><div class="fence-diagram-image"><img src="/assets/${g.image}" alt="${g.alt}" loading="lazy">${g.points.map((p,i)=>`<button type="button" class="fence-hotspot" style="left:${p[0]}%;top:${p[1]}%" data-point="${i}" aria-label="Show ${p[2]}" aria-expanded="false" aria-controls="fence-point-popover">+</button>`).join('')}<div class="fence-point-popover" id="fence-point-popover" role="status" hidden><button class="fence-popover-close" type="button" aria-label="Close fence detail">×</button><h3></h3><p></p></div></div><figcaption>${g.caption}</figcaption></figure><div class="fence-detail-list"><h3>Fence details to review</h3>${g.points.map(p=>`<details><summary>${p[2]}</summary><p>${p[3]}</p></details>`).join('')}</div></div>`;
    const popover=section.querySelector('.fence-point-popover');
    const close=()=>{popover.hidden=true;section.querySelectorAll('.fence-hotspot').forEach(b=>{b.classList.remove('active');b.setAttribute('aria-expanded','false')});};
    const choose=(button,i)=>{
      close();const p=g.points[i];popover.querySelector('h3').textContent=p[2];popover.querySelector('p').textContent=p[3];
      const image=section.querySelector('.fence-diagram-image');const x=p[0];const y=p[1];
      // Place the explanation near the selected component, with room for the panel.
      popover.style.left=`${x>58?Math.max(3,x-34):Math.min(65,x+5)}%`;
      popover.style.top=`${y>62?Math.max(3,y-29):Math.min(68,y+7)}%`;
      popover.hidden=false;button.classList.add('active');button.setAttribute('aria-expanded','true');
    };
    section.querySelectorAll('.fence-hotspot').forEach(b=>{
      b.addEventListener('click',()=>choose(b,Number(b.dataset.point)));
      if(window.matchMedia('(hover: hover)').matches)b.addEventListener('mouseenter',()=>choose(b,Number(b.dataset.point)));
    });
    section.querySelector('.fence-popover-close').addEventListener('click',close);
    section.querySelector('.fence-diagram-image').addEventListener('mouseleave',close);
    section.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
  }
  if(!key){
    const anchor=path==='/'?main.querySelector('.home-materials'):main.querySelector('.hub-services');
    if(!anchor)return;
    const section=document.createElement('section');
    section.className='fence-interactive fence-interactive-chooser';
    section.id='explore-fence-details';
    section.innerHTML='<div class="wrap"><div class="fence-chooser-heading"><h2>See what goes into your fence</h2><p>Start with a material. Its page shows the styles and the details behind the finished fence.</p></div><div class="fence-preview-grid"></div></div>';
    anchor.after(section);
    const choices=[['Vinyl','vinyl-fence'],['Wood','wood-fence'],['Aluminum','aluminum-fence'],['Chain-Link','chain-link-fence']];
    const images={'vinyl-fence':'vinyl-steel-post-cutaway.webp','wood-fence':'wood-component-guide.svg','aluminum-fence':'aluminum-component-guide.svg','chain-link-fence':'chain-link-component-guide.svg'};
    section.querySelector('.fence-preview-grid').innerHTML=choices.map(([name,k])=>`<a class="fence-preview-card" href="/fences/${k}/#inside-fence"><img src="/assets/${images[k]}" alt="${guides[k].alt}" loading="lazy"><span><strong>${name}</strong><small>Explore the fence details</small></span></a>`).join('');
    return;
  }
  const st=styles[key],g=guides[key];
  const cards=document.createElement('section');
  cards.className='fence-style-section';
  cards.id='fence-styles';
  cards.innerHTML=`<div class="wrap"><div class="fence-style-heading"><h2>${st.heading}</h2><p>${st.intro}</p></div><div class="fence-style-grid">${st.cards.map(([name,size,copy,image])=>`<article class="fence-style-card"><img src="/assets/${image}" alt="${name} fence example" loading="lazy"><div><h3>${name}</h3><p class="fence-size">Section shown: ${size}</p><p>${copy}</p><a class="button button-outline" href="/contact/">Request a Free Fence Quote</a></div></article>`).join('')}</div><p class="fence-style-note">${st.note}</p></div>`;
  entry.before(cards);
  const previous=main.querySelector('.post-explainer, .wood-foundation');
  previous?.remove();
  const section=document.createElement('section');
  section.className='fence-interactive';
  section.id='inside-fence';
  renderInteractive(section,g);
  (main.querySelector('.service-story')||main.querySelector('.page-hero')).after(section);
})();
