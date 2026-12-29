/* Final editorial pass for the review mockup. Runs after the page-specific copy. */
(() => {
  const path = location.pathname.replace(/\/+$/, '/') || '/';
  const main = document.querySelector('#main');
  if (!main) return;

  const extra = {
    '/': [
      ['Can Ideal Fence Build Single and Double Gates?', 'Yes. Explain the people or equipment that must pass through so the team can plan clear width, swing, latch and support with the fence line.'],
      ['Can I Use Different Fence Styles in One Yard?', 'Discuss where screening matters and where you want an open view. The transition, height and gates should work as one property plan.']
    ],
    '/compare-fences/': [
      ['Which Fence Works for a Dog?', 'Start with your dog’s size and habits. Check the proposed height, openings, bottom clearance and gate latch for the complete enclosure.'],
      ['Can an Aluminum or Vinyl Fence Be Used Around a Pool?', 'A style may be part of a pool barrier, but the entire fence and gate plan must be checked against the requirements for your address.'],
      ['Does Ideal Fence Install Gates With Each Material?', 'Single and double gates can be planned with the fence. Compare width, swing, hardware and post support in the written scope.']
    ],
    '/resources/photo-gallery/': [
      ['Can I Use a Project Photo to Start My Fence Plan?', 'Yes. Share the photo and point out the material, height or board pattern you like. The layout and installation still need to fit your property.'],
      ['Are the Photos a Promise of the Same Finished Fence?', 'No. They show examples from project imagery. Product choices, ground conditions, gates and the written proposal determine your finished fence.'],
      ['What Should I Look for Beyond the Fence Panels?', 'Notice corners, changing grade, gate locations and how the fence meets the house or landscape. Ask how the foundation is specified for your project.'],
      ['Can I Compare Wood and Vinyl for a Similar Look?', 'Yes. Discuss the same fence line and height, then compare the screening, care and construction included in each option.'],
      ['Do You Have Examples of Gates?', 'Use project photos to show the access you want, then discuss clear width, swing, latch and support for your own yard.'],
      ['How Do I Request a Quote Based on a Photo?', 'Send the photo with your installation address, a rough fence line and the parts you want to keep or change.']
    ],
    '/company/about-us/': [
      ['Who Owns Ideal Fence?', 'James and Monica are the owner operators. Ideal Fence is based in Kokomo, Indiana.'],
      ['Where Is Ideal Fence Located?', 'Its business location is 500 Reynolds Drive, Kokomo, IN 46902. It serves the listed surrounding communities from that one location.'],
      ['What Should I Bring to the First Conversation?', 'Share your address, the area to fence, photos, the problem you want to solve and any gates or existing fence to consider.'],
      ['How Does Ideal Fence Plan the Foundation?', 'Ask which post and support system is specified for your material and property. The written proposal should describe the work.'],
      ['Does Ideal Fence Build Gates?', 'Yes. The team can discuss single and double gate construction, opening width, swing and support. Gate automation is not offered.'],
      ['When Do I Choose the Final Material?', 'Start with your yard goal. Compare the style, care, line, posts and gates before approving a written scope.']
    ],
    '/indiana-fence-company/': [
      ['Which Communities Does Ideal Fence Serve?', 'The site lists Kokomo, Tipton, Marion, Frankfort, Westfield, Noblesville, Greentown, Russiaville, Sharpsville, Galveston and Walton. Confirm availability for your exact address.'],
      ['Is There an Ideal Fence Office in Each Town?', 'No. Ideal Fence operates from one Kokomo location at 500 Reynolds Drive and serves projects in the listed communities.'],
      ['Does a Mailing Address Decide Which Fence Rules Apply?', 'Not always. Confirm the responsible city, town or county office for the installation address and check any applicable HOA requirements.'],
      ['What Should I Send to Start a Local Quote?', 'Share your installation address, photos, a rough fence line, the yard problem and the gates you need.'],
      ['Can I Compare Two Materials for the Same Yard?', 'Yes. Keep the proposed footprint, height and gates consistent so the differences in material, care and installation scope are clear.'],
      ['How Should I Plan Gates?', 'Mark daily paths and equipment routes before choosing the final line. Discuss clear width, swing, latch and foundation support.']
    ],
    '/contact/': [
      ['Can I Ask for a Quote Before Choosing a Material?', 'Yes. Start with the yard problem, installation address and any photos. The team can help compare options for the same area.'],
      ['What Information Helps With a Fence Quote?', 'A rough line, the space to enclose, privacy or pet needs, gates, slopes and any existing fence give the conversation a useful start.'],
      ['Can I Call Ideal Fence?', 'Yes. The Kokomo phone number shown on this mockup is (765) 434-6170.'],
      ['Where Is Ideal Fence Based?', 'Ideal Fence is based at 500 Reynolds Drive, Kokomo, IN 46902 and serves the listed North Central Indiana communities.'],
      ['Does the Form on This Mockup Send My Details?', 'No. The form is a preview. Use the phone or email link for a real inquiry until the final website form is connected and tested.'],
      ['What Happens After I Share My Fence Goal?', 'Discuss the property, layout, material, foundation and gates with the team. Review the written scope before approving the project.']
    ]
  };

  const cityKey = path.match(/^\/indiana-fence-company\/([a-z-]+)-indiana-fence-company\/$/)?.[1];
  if (cityKey && window.locationPages?.[cityKey]) {
    const townQuestions = {
      kokomo:[['Can I Compare a Patio Screen With a Full Yard Enclosure?','Yes. Sketch both lines and keep the gate needs clear. A shorter privacy section and a full pet boundary solve different problems and need separate scopes.'],['What Does the Kokomo Foundation Photo Show?','It shows steel foundation posts and brackets on one vinyl installation before the sleeves went on. Ask what foundation is specified for your own project.'],['Do Kokomo Fences and Pools Have the Same Approval?','The city’s residential permit guide treats fence and pool work separately. Confirm the current instructions and full barrier requirements for your address.']],
      tipton:[['Why Include Gates on the Tipton Site Plan?','Gate locations affect the route through the yard and the fence layout submitted for review. Mark walk and equipment openings before finalizing the drawing.'],['What If the Fence Is Near a Tipton Property Line?','The published application describes additional boundary documentation in some near-line cases. Ask the city which documents apply to your parcel.'],['How Do I Compare Wood and Vinyl in Tipton?','Use the same line, height and gates in both proposals, then review appearance, care, supports and included work.']],
      marion:[['Could a Smaller Marion Enclosure Meet My Goal?','Often it is worth comparing a space near the house with a full boundary. Keep access, corners and usable area visible on both sketches.'],['Where Should a Marion Equipment Gate Go?','Place it on the route from the drive or storage area to the space you maintain. Check clear width and swing before closing the line.'],['What If the Marion Fence Is Near a Pool?','Discuss the complete barrier and gate, then confirm current local requirements for your installation address. A material or photo alone does not establish compliance.']],
      frankfort:[['Why Does a Frankfort Corner Lot Need More Planning?','The published fence code addresses intersection visibility. Ask the responsible office how current sightline rules apply to your particular lot before fixing the line.'],['What Should Be Identical Across Frankfort Quotes?','Keep the footprint, height, corners and gates consistent. Then compare materials, supports, removal and care.'],['Can a Frankfort Fence Mix Private and Open Sections?','Discuss screening at the patio with an open boundary elsewhere. The transition and gates still need to function as one plan.']],
      westfield:[['Does Westfield Require a Fence Building Permit?','The city’s residential guidance says fences do not need a building permit. Property lines, easements and HOA restrictions still need review for the address.'],['What If a Westfield Easement Crosses the Proposed Line?','Bring the plot plan and ask the responsible office and any easement holder about restrictions before approving placement.'],['Can I Keep Landscaping Visible Behind the Fence?','An ornamental aluminum section can preserve a view while wood or vinyl screens a seating area. Check the full line and neighborhood rules.']],
      noblesville:[['What Does Noblesville Ask for With a Fence?','The city publishes residential fence permit guidance. Check the current application and neighborhood documents for the actual property.'],['Is a Pool Fence the Same as a Yard Fence?','A pool needs a complete barrier and gate review. Confirm Noblesville’s current pool requirements separately from the general fence decision.'],['Can Different Noblesville Sections Have Different Jobs?','Yes. Map where privacy, pet containment and an open view matter, then plan transitions and gates as one enclosure.']],
      greentown:[['What Should the Greentown Property Diagram Show?','Show the house, driveway, proposed line, corners, structures and gate swing. Add slopes or areas where a pet could find a gap.'],['Is the Diagram Only for a Permit?','No. The same drawing can help the team estimate the actual line and openings. Check the town’s current permit instructions for submission details.'],['Would Chain-Link or Wood Better Fit a Greentown Pet Yard?','Compare the privacy you want with mesh openings, ground clearance, gate latches and care. The dog’s habits set the enclosure requirements.']],
      russiaville:[['Is a Partial Yard Fence Worth Comparing?','Yes. Sketch the space used most often and a longer option; compare access, footage and where gates would land.'],['Where Do I Find Russiaville Fence Review Information?','The town publishes fence and building permit resources. Confirm the current process for the property before setting an installation date.'],['How Can I Keep a Garden Route Open?','Mark the route from the house to the garden and storage area, then size the gate for the widest equipment that will use it.']],
      sharpsville:[['When Should I Ask About the Town Board?','Before treating the layout or installation date as final. The town publishes a Board review process; contact the clerk for current timing.'],['What Should Accompany a Sharpsville Fence Drawing?','Review the current application, site-plan and neighbor-form instructions with the town. Bring the same line and gates into the quote discussion.'],['Can I Choose the Material Before Approval?','You can compare styles, but keep any boundary or review questions open until the responsible office confirms the current requirements.']],
      galveston:[['Should Privacy or Pet Containment Lead the Design?','Choose the more urgent problem first. A patio sightline and a dog’s ground gaps or latch needs can call for different fence details.'],['Could Two Materials Work in One Galveston Yard?','Discuss a screened seating area and an open enclosure on the same sketch. Check how the sections join and where gates belong.'],['Which Local Office Should I Contact?','Use the installation address to check whether town or county guidance applies. The Galveston town resources are a starting point for current contact information.']],
      walton:[['How Do I Find the Planning Rules for My Walton Parcel?','Use the installation address with Cass County Planning’s Walton resources and confirm the current requirements with the responsible office.'],['How Can I Keep Yard Care Practical?','Mark mowing and garden routes on both the shorter and longer sketches, including gate locations and access to both sides of the line.'],['Where Would a Double Gate Be Useful?','Mark the route for equipment from the drive or storage area and check the clear opening and swing before the line is final.']]
    };
    extra[path] = townQuestions[cityKey];
  }

  let list = main.querySelector('.rich-faq, .section-faq-home .accordion, .city-faq .accordion, .accordion');
  if (!list && extra[path]?.length === 6) {
    const faq = document.createElement('section');
    faq.className = 'section editorial-section tone-white added-faq';
    faq.innerHTML = '<div class="wrap"><div class="section-header"><h2>Questions Before You Decide</h2><p>Answers to common questions about this part of your fence plan.</p></div><div class="rich-faq"></div></div>';
    const closer = main.querySelector('.service-cta') || main.querySelector('.quote-banner')?.closest('section');
    if (closer) closer.before(faq);
    else main.append(faq);
    list = faq.querySelector('.rich-faq');
  }
  if (list) {
    const needed = Math.max(0, 6 - list.querySelectorAll('details').length);
    (extra[path] || []).slice(0, needed).forEach(([question, answer]) => {
      const item = document.createElement('details');
      const summary = document.createElement('summary');
      if (list.classList.contains('rich-faq')) {
        const heading = document.createElement('h3');
        heading.textContent = question;
        summary.append(heading);
      } else summary.textContent = question;
      const paragraph = document.createElement('p');
      paragraph.textContent = answer;
      item.append(summary, paragraph);
      list.append(item);
    });
  }

  const names = {'ideal fence':'Ideal Fence','north central indiana':'North Central Indiana',ideal:'Ideal',james:'James',monica:'Monica',kokomo:'Kokomo',indiana:'Indiana',tipton:'Tipton',marion:'Marion',frankfort:'Frankfort',westfield:'Westfield',noblesville:'Noblesville',greentown:'Greentown',russiaville:'Russiaville',sharpsville:'Sharpsville',galveston:'Galveston',walton:'Walton',google:'Google',hoa:'HOA',llc:'LLC',diy:'DIY',faq:'FAQ',faqs:'FAQs',seo:'SEO',aeo:'AEO',geo:'GEO','i-beam':'I-beam'};
  const toSentence = text => text.replace(/\bIN\b/g,'§state§').toLocaleLowerCase('en-US')
    .replace(/\b(ideal fence|north central indiana|ideal|james|monica|kokomo|indiana|tipton|marion|frankfort|westfield|noblesville|greentown|russiaville|sharpsville|galveston|walton|google|hoa|llc|diy|faq|faqs|seo|aeo|geo|i-beam)\b/gi,word=>names[word.toLowerCase()]||word)
    .replace(/§state§/g,'IN').replace(/[a-z]/i,c=>c.toUpperCase()).replace(/\bi\b/g,'I');
  const headingText = node => {
    if (node.closest('.home-review-person')) return;
    for (const child of node.childNodes) {
      if (child.nodeType === Node.TEXT_NODE && child.textContent.trim()) {
        let updated = toSentence(child.textContent);
        if (/^H[123]$/.test(node.tagName) && !node.closest('.home-review-card') && !/[.!?]\s*$/.test(node.textContent.trim()) && child === [...node.childNodes].filter(n=>n.nodeType===Node.TEXT_NODE&&n.textContent.trim()).at(-1)) updated=updated.replace(/\s*$/,'')+'.';
        if (updated !== child.textContent) child.textContent = updated;
      }
    }
  };
  const normalize = () => document.querySelectorAll('h1,h2,h3,summary').forEach(headingText);
  normalize();
  new MutationObserver(() => normalize()).observe(main, {childList:true, characterData:true, subtree:true});

  if (list) {
    const pairs = [...list.querySelectorAll('details')].map(item => [
      item.querySelector('summary')?.textContent.trim(),
      item.querySelector('p')?.textContent.trim()
    ]).filter(([q,a]) => q && a);
    if (pairs.length === 6) {
      const entities = pairs.map(([name,text]) => ({'@type':'Question', name, acceptedAnswer:{'@type':'Answer', text}}));
      const existing = document.querySelector('#content-schema');
      if (existing) {
        const data = JSON.parse(existing.textContent);
        const faqNode = data['@graph']?.find(node => node['@type'] === 'FAQPage');
        if (faqNode) faqNode.mainEntity = entities;
        existing.textContent = JSON.stringify(data);
      } else {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.id = 'faq-schema-enhanced';
        script.textContent = JSON.stringify({'@context':'https://schema.org','@type':'FAQPage',mainEntity:entities});
        document.head.append(script);
      }
    }
  }
})();
