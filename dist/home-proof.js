/* Home proof sections: original welcome video and dated Google review excerpts. */
(() => {
  if (location.pathname.replace(/\/+$/,'/') !== '/') return;
  const main=document.querySelector('#main');
  if (!main || main.querySelector('.home-welcome-video')) return;
  const video=document.createElement('section');
  video.className='home-welcome-video';
  video.setAttribute('aria-labelledby','home-video-heading');
  video.innerHTML=`<div class="wrap home-video-layout">
    <div class="home-video-copy"><span class="home-proof-label">Meet Ideal Fence</span>
      <h2 id="home-video-heading">A Welcome From the People Behind the Work</h2>
      <p>Before you choose a style, get to know the local team you would be working with. See the people behind Ideal Fence, then tell us what needs to change in your yard.</p>
      <a class="button button-yellow" href="/company/about-us/">Meet James and Monica</a>
    </div>
    <div class="home-video-media"><iframe src="https://www.youtube-nocookie.com/embed/2Ank7Dd2t9c" title="Welcome to Ideal Fence video" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
      <a class="home-video-source" href="https://www.youtube.com/watch?v=2Ank7Dd2t9c" target="_blank" rel="noopener noreferrer">Watch on YouTube</a></div>
  </div>`;
  const owner=main.querySelector('.section-owner-home');
  if (owner) owner.after(video);
  else main.querySelector('.quote-banner')?.closest('section')?.before(video);

  const reviews=[
    {name:'Ethan Craig',quote:'Couldn’t be happier with the finished product! Our white vinyl fence looks pretty great in our backyard.',url:'https://www.google.com/maps/reviews/data=!4m6!14m5!1m4!2m3!1sCi9DQUlRQUNvZENodHljRjlvT2s0eVZGSkdNMEpRTjFKbFJuZDVlbFpUYmtWaUxYYxAB!2m1!1s0x88149afbc8f5f7f1:0x7abc9bbc62131267'},
    {name:'Paulette Greenberg',quote:'They were professional, prompt, and friendly. The crew did a fantastic job.',url:'https://www.google.com/maps/reviews/data=!4m6!14m5!1m4!2m3!1sCi9DQUlRQUNvZENodHljRjlvT2toUlZEQnVaRXBLYkY5VmJHeFRZMUZaTlhaWFIwRRAB!2m1!1s0x88149afbc8f5f7f1:0x7abc9bbc62131267'},
    {name:'Jeff',quote:'James and his crew were great to work with. They did a nice job installing my vinyl fence.',url:'https://www.google.com/maps/reviews/data=!4m6!14m5!1m4!2m3!1sCi9DQUlRQUNvZENodHljRjlvT2poUVptb3hVR3BaV0VKeGVEWnBOSGhNYURsSVZFRRAB!2m1!1s0x88149afbc8f5f7f1:0x7abc9bbc62131267'},
    {name:'Alfred Monize',quote:'They were very careful to not harm any of our landscaping. They were efficient and respectful.',url:'https://www.google.com/maps/reviews/data=!4m6!14m5!1m4!2m3!1sChdDSUhNMG9nS0VJQ0FnSURPd0xyejhnRRAB!2m1!1s0x88149afbc8f5f7f1:0x7abc9bbc62131267'},
    {name:'Betsy Rowe',quote:'I can’t say enough about Ideal Fence. They are knowledgeable, honest, hard working and installed a high quality product.',url:'https://www.google.com/maps/reviews/data=!4m6!14m5!1m4!2m3!1sCi9DQUlRQUNvZENodHljRjlvT2tka2NuWjRhRVZhY0haeFdGbHhYMEpRV1VwWmNHYxAB!2m1!1s0x88149afbc8f5f7f1:0x7abc9bbc62131267'}
  ];
  const reviewsSection=document.createElement('section');
  reviewsSection.className='home-reviews';
  reviewsSection.setAttribute('aria-labelledby','home-reviews-heading');
  const cards=reviews.map(r=>`<article class="home-review-card">
      <div class="home-review-person"><span class="home-review-avatar" aria-hidden="true">${r.name.charAt(0)}</span><div><h3>${r.name}</h3><span>Google review</span></div></div>
      <div class="home-review-stars" aria-label="5 out of 5 stars">★★★★★</div>
      <blockquote>“${r.quote}”</blockquote>
      <a class="text-link" href="${r.url}" target="_blank" rel="noopener noreferrer" aria-label="Read ${r.name}'s review on Google">Read on Google</a>
    </article>`).join('');
  reviewsSection.innerHTML=`<div class="wrap">
    <div class="home-reviews-head"><div><span class="home-proof-label">From Our Customers</span>
      <h2 id="home-reviews-heading">Ideal Fence Customer Reviews</h2>
      <p>Hear from homeowners about their fence projects and experience with the team.</p></div>
      <a class="home-rating" href="https://maps.google.com/?cid=8844115001650385511" target="_blank" rel="noopener noreferrer" aria-label="See Ideal Fence Google reviews">
        <strong>4.7<span> / 5</span></strong><span>80 Google reviews<br><small>Snapshot · September 19, 2026</small></span>
      </a></div>
    <div class="home-reviews-grid">${cards}</div>
    <p class="home-review-note">Selected review excerpts. Rating and count were recorded on September 19, 2026 and do not update live.
      <a href="https://maps.google.com/?cid=8844115001650385511" target="_blank" rel="noopener noreferrer">See all reviews on Google</a></p>
  </div>`;
  const faq=main.querySelector('.section-faq-home,.faq-section-redesign');
  const closer=main.querySelector('.quote-banner')?.closest('section');
  if (faq) faq.before(reviewsSection);
  else if (closer) closer.before(reviewsSection);
  else main.append(reviewsSection);
})();
