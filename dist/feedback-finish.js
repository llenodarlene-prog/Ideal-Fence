/* Final owner feedback for the review mockup. */
(() => {
  const path=location.pathname.replace(/\/+$/,'/')||'/';
  const main=document.querySelector('#main'); if(!main)return;

  if(path==='/'){
    const hero=main.querySelector('.hero-photo img');
    if(hero){hero.src='/assets/gallery_vinyl.jpg';hero.alt='Finished white vinyl privacy fence bordering a planted yard';}
    const caption=main.querySelector('.hero-photo .photo-caption');
    if(caption)caption.textContent='A finished Ideal Fence yard';
    const plan=main.querySelector('.home-plan .wrap');
    const steps=plan?.querySelector('.mini-steps');
    steps?.insertAdjacentHTML('beforebegin',`<figure class="home-plan-photo"><img src="/assets/consultation.webp" alt="Ideal Fence representative reviewing fence choices with homeowners beside a vinyl fence" loading="lazy"><figcaption>Start with a conversation about your yard. We will help you compare the choices before installation.</figcaption></figure>`);
  }

  const material=path.match(/^\/fences\/(privacy-fence|vinyl-fence|wood-fence|aluminum-fence|chain-link-fence)\/$/)?.[1];
  if(!material)return;
  const narrative={
    'privacy-fence':['Privacy starts with the view into the place you use.','If the patio feels exposed, a fence on the wrong line will not change that. It can be frustrating to pay for a whole boundary while still avoiding your favorite seat. We will look at the sightline, grade and gates with you, then compare wood and vinyl where screening will make the yard easier to enjoy.'],
    'vinyl-fence':['Choose vinyl for the life behind the fence.','A photo of a white panel cannot tell you whether the patio will feel private or the dog can slip through an opening. That uncertainty makes a material choice harder than it needs to be. We will compare a solid or open style, plan the gate and show you what supports the finished fence, so the yard works as well as it looks.'],
    'wood-fence':['Make the natural look useful every day.','If the patio is visible from next door, a board pattern with the wrong gaps can leave you just as exposed. You should not have to guess how a sample will look from your seat or what care it will need later. We will review the view, board arrangement, gates and finish care with you before the wood fence is installed.'],
    'aluminum-fence':['Keep the view and define the space.','A solid wall can take away the open landscape you enjoy, but an ornamental fence still has to suit the people and pets using the yard. It is easy to feel unsure about spacing and gate details, especially near a pool. We will plan the full boundary around its purpose and identify the local requirements that need confirmation.'],
    'chain-link-fence':['Give the yard a practical boundary.','If a dog needs room to roam, an open mesh fence may suit the job, but a loose bottom gap or poorly placed gate can make it less useful. You deserve to know exactly what the quote includes. We will discuss mesh, height, ground clearance and access around your daily routine before the line is built.']
  }[material];
  const story=main.querySelector('.service-story');
  if(story){
    story.querySelector('.story-lead').textContent=narrative[1];
    story.querySelector('.story-heading h2').textContent=narrative[0];
  }
  if(material==='vinyl-fence'){
    const details=[
      ['White Vinyl Sleeve','The finished sleeve covers the steel support. Choose the panel height and appearance around your yard, then check the exact product in your proposal.'],
      ['Upper Bracket','The bracket fits between the sleeve and steel in the illustrated post system. Ask how the sleeve is supported at your corners and gates.'],
      ['Galvanized Steel Post','The original Ideal Fence illustration shows an eight-foot post, four feet above and four feet below ground, inside a six-foot vinyl sleeve.'],
      ['Lower Bracket','A second bracket supports the sleeve near ground level in this illustrated assembly. The written scope should specify the actual system.'],
      ['Driven Foundation','The steel continues below grade in the documented Kokomo installation. Ground conditions and your proposed foundation belong in the estimate conversation.']
    ];
    const section=document.createElement('section');section.className='post-explainer';
    section.innerHTML=`<div class="wrap post-layout"><div class="post-copy"><h2>Look Inside the Vinyl Fence</h2><p>A finished white post hides the support underneath. Select a labeled component to see what it does, then ask us how the post system and gate supports are specified for your property.</p><div class="post-controls" role="group" aria-label="Explore vinyl post components">${details.map((d,i)=>`<button type="button" class="post-tab${i===0?' active':''}" data-post="${i}" aria-pressed="${i===0}"><span>0${i+1}</span>${d[0]}</button>`).join('')}</div><div class="post-detail" aria-live="polite"><h3>${details[0][0]}</h3><p>${details[0][1]}</p></div><a class="button button-blue" href="/contact/">Request a Free Fence Quote</a></div><figure><img src="/assets/vinyl-steel-post-cutaway.webp" alt="Illustration of Ideal Fence vinyl post sleeves, brackets and steel foundation extending below ground" loading="lazy"><figcaption>Illustration from Ideal Fence's current website. Dimensions describe the pictured system; confirm your written proposal.</figcaption></figure></div>`;
    main.querySelector('.service-six')?.after(section);
    section.querySelectorAll('.post-tab').forEach(button=>button.addEventListener('click',()=>{
      const i=Number(button.dataset.post);
      section.querySelectorAll('.post-tab').forEach(b=>{const on=b===button;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));});
      section.querySelector('.post-detail').innerHTML=`<h3>${details[i][0]}</h3><p>${details[i][1]}</p>`;
    }));
  }
  if(material==='wood-fence'){
    const section=document.createElement('section'); section.className='wood-foundation';
    section.innerHTML=`<div class="wrap wood-foundation-layout"><div><h2>Ask What Supports the Wood</h2><p>The boards create the look and screen the view. Posts, rails and gate supports make that line work day after day. Ideal Fence describes galvanized steel posts driven four feet into the ground for its wood system. Ask us to show how the specified posts and any sleeves connect to your chosen board pattern and gates.</p><ul><li><strong>At the surface:</strong> Compare board spacing, rail layout and the view from both sides.</li><li><strong>Below the surface:</strong> Review the steel post foundation described in your quote.</li><li><strong>At each opening:</strong> Confirm gate width, swing, support and hardware.</li></ul><a class="button button-blue" href="/contact/">Request a Free Fence Quote</a></div><figure><img src="/assets/foundation.jpg" alt="Ideal Fence steel foundation posts visible during an installation" loading="lazy"><figcaption>Real installation-stage photo showing steel supports. The pictured project is vinyl; ask for the wood system specified for your property.</figcaption></figure></div>`;
    main.querySelector('.service-six')?.after(section);
  }
})();
