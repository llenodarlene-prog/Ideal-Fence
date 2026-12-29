/* Add a useful decision detail only where the card's existing copy is still brief. */
(() => {
  const main=document.querySelector('#main'); if(!main)return;
  const path=location.pathname.replace(/\/+$/,'/')||'/';
  const material=path.match(/^\/fences\/(privacy|vinyl|wood|aluminum|chain-link)-fence\/$/)?.[1];
  const styleNotes={
    privacy:[
      'Check the sightline from the patio before choosing how much of the boundary to screen.',
      'Compare the visible board pattern from both the house and neighboring side.',
      'Ask whether gaps in this pattern will still give the seating area the privacy you want.'
    ],
    vinyl:[
      'Ask how the panel follows changes in grade and how the gate will match the chosen style.',
      'Check the open top from the viewing angle that matters most to your household.',
      'Compare spacing from the patio and the property edge before choosing the panel.',
      'Measure the lower gap and openings if children or pets use the enclosed space.',
      'Consider how the style looks from the street as well as from inside the yard.',
      'Look at the lowest point of the curve before deciding whether it meets the boundary goal.'
    ],
    wood:[
      'Check how this run meets an existing structure and where a gate should sit.',
      'Compare the view at an angle from the seating area before confirming the pattern.',
      'Keep the path and mowing route in mind when planning the open boundary.',
      'Check the lowest point of the scallop against the enclosure you need.',
      'Review the finished face from both sides and ask about finish care.',
      'Check how the long horizontal runs follow a change in grade.'
    ],
    aluminum:[
      'Check picket openings and ground clearance on the actual slope, not only on a level sample.',
      'Confirm the proposed gate and latch match how the opening will be used.',
      'If this is a pool boundary, review the full barrier rules for the installation address.'
    ],
    'chain-link':[
      'Compare coating, mesh and framework as one specified system in the written scope.',
      'Walk the line to check corners and bottom gaps where grade changes.',
      'Measure the equipment route before settling on the gate opening and swing.'
    ]
  };
  const words=s=>s.trim().split(/\s+/).length;
  if(material) main.querySelectorAll('.fence-style-card .flip-back p').forEach((p,i)=>{
    const extra=styleNotes[material]?.[i];
    if(extra&&words(p.textContent)<38&&!p.textContent.includes(extra))p.textContent=p.textContent.trim()+' '+extra;
  });
  const storyNotes={
    privacy:'The useful first measurement is the view into the space you use, including any higher neighboring ground.',
    vinyl:'Compare the finished panel with its support, gate and grade details in the proposed installation.',
    wood:'Ask how board spacing, weathering and the gate plan affect the view from your patio.',
    aluminum:'Check picket spacing and the lower gap along the whole line, especially if a pool is involved.',
    'chain-link':'Check mesh, lower clearance and latch operation for the pet or equipment route you need.'
  };
  const storyDecisions={
    wood:['Compare the sightline at the patio before deciding how close the boards should sit.','Ask what finish care the proposed wood will need as weather changes its appearance.','Include access to the garden and equipment route in the gate plan.'],
    vinyl:['Check whether a solid or open panel fits the actual view into your yard.','Review what cleaning the chosen vinyl style will need over time.','Make sure a walk or equipment gate sits on the route you already use.'],
    privacy:['Measure the view from the place you sit, including higher neighboring ground.','A screen should make the patio feel usable without blocking a view you want to keep.','Place the gate where the enclosure stays easy to use each day.'],
    aluminum:['Check spacing and lower clearance along the whole run, including slopes.','An open fence defines the boundary while keeping more of the yard in view.','Plan gate access and check any pool requirements for the actual address.'],
    'chain-link':['Check the mesh and bottom gap along the complete pet route.','An open boundary can make room for a dog without screening the whole yard.','Measure equipment access before choosing the gate width.']
  };
  if(material) main.querySelectorAll('.service-story .full-flip-card .flip-back p').forEach((p,i)=>{
    const extra=storyDecisions[material]?.[i]||storyNotes[material];if(extra&&words(p.textContent)<35&&!p.textContent.includes(extra))p.textContent=p.textContent.trim()+' '+extra;
  });
  const choices={
    'fence installation':'Discuss the fence line, post support and gate locations together so the written scope describes the complete installation.',
    'fence replacement and removal':'Confirm which old posts and panels come down, how debris is handled and what remains connected to the new work.',
    'gate installation and replacement':'Check clear opening, swing, latch and supporting posts against the daily route through the yard.',
    'fence repair':'Photograph the adjoining posts and the full run so the team can assess whether damage is isolated.',
    'fence cleaning, staining and maintenance':'Identify the material and existing finish before discussing preparation, cleaning or a treatment for installed wood.',
    'privacy fences':'Measure the view to screen from the place you sit before comparing wood and solid vinyl.',
    'vinyl fences':'Compare the panel style, foundation and gate construction in the same written proposal.',
    'wood fences':'Review the board pattern from both sides and plan for weathering and finish care.',
    'aluminum fences':'Check picket openings, ground clearance and gate operation for the actual property.',
    'chain-link fences':'Discuss mesh, framework, bottom gap and gate width as parts of one enclosure.'
  };
  main.querySelectorAll('.full-flip-card:not(.fence-style-card) .flip-back p').forEach(p=>{
    const title=p.closest('.full-flip-card')?.querySelector('.flip-front h3')?.textContent.toLowerCase().replace(/[.!?]$/,'').trim();
    const extra=choices[title];if(extra&&words(p.textContent)<34&&!p.textContent.includes(extra))p.textContent=p.textContent.trim()+' '+extra;
  });
})();
