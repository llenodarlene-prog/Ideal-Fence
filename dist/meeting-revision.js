/* December design review: preserve approved copy and make details progressive. */
(() => {
  const main=document.querySelector('#main');
  if(!main)return;
  const path=location.pathname.replace(/\/+$/,'/')||'/';

  if(path==='/'){
    const guide=main.querySelector('.home-guide');
    const video=guide?.querySelector('.home-guide-video');
    const plan=main.querySelector('.home-plan');
    if(guide && video && plan){
      const section=document.createElement('section');
      section.className='home-video-chapter';
      section.setAttribute('aria-labelledby','welcome-video-heading');
      section.innerHTML='<div class="wrap home-video-chapter-layout"><div><h2 id="welcome-video-heading">A welcome from James and Monica</h2><p>Get to know the people who will help you turn questions about your yard into a fence plan.</p></div></div>';
      section.querySelector('.home-video-chapter-layout').append(video);
      main.querySelector('.home-materials')?.after(section);
    }
    const hero=main.querySelector('.hero-photo img');
    if(hero)hero.alt='Finished white vinyl privacy fence bordering a planted yard';
  }

  // Answers are available on click, touch, and keyboard. Keep them in the DOM.
  main.querySelectorAll('.accordion details').forEach(details=>{
    details.classList.add('faq-disclosure');
    details.querySelector('summary')?.setAttribute('aria-label',details.querySelector('summary').textContent.trim());
  });
})();
