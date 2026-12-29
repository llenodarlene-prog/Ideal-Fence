/* Put each reused card to work for the page it appears on. */
(() => {
  const main=document.querySelector('#main');if(!main)return;
  const path=location.pathname.replace(/\/+$/,'/')||'/';
  const key=card=>card.querySelector('.flip-front h3')?.textContent.toLowerCase().replace(/[.!?]$/,'').trim();
  const serviceKeys=['fence installation','fence replacement and removal','gate installation and replacement','fence repair','fence cleaning, staining and maintenance'];
  const optionKeys=['privacy fences','vinyl fences','wood fences','aluminum fences','chain-link fences'];
  const write=(selector,copy)=>main.querySelectorAll(selector).forEach(card=>{const p=card.querySelector('.flip-back p'),text=copy[key(card)];if(p&&text)p.textContent=text;});

  if(path==='/resources/photo-gallery/'){
    const gallery={
      'vinyl privacy fencing':'A solid vinyl panel can change the view into a seating area. Save the angle you like, then photograph your own patio from the house and from the neighboring side. Height, grade and gate position determine whether a similar layout would screen the right place.',
      'horizontal wood fencing':'The horizontal board pattern is the visual feature here. Compare that look with the support behind it, the spacing between boards and the finish care you are willing to plan. Your own line and gate openings may change how the pattern continues around corners.',
      'wood fence near a pool':'Use this photo to discuss screening near water, not to assume the pictured fence meets the rules for your pool. A complete barrier also depends on height, openings, gate operation and the requirements for your installation address.',
      'wood fence and landscape':'Notice how the boards meet the ground and the planted areas. A similar yard may need different post locations, access for maintenance and a plan for weathering. Show the team the plants and grade you want to work around.',
      'open-view aluminum fencing':'The open pickets keep the landscape visible while defining the edge. If you are planning around a pool, ask about spacing, grade and the gate latch as one barrier. The applicable rules must be checked for your address.',
      'white vinyl yard fence':'Look at the finished line from inside the yard, then consider where a gate would make the enclosure useful. Ask how the selected panel style, supporting posts and slope treatment will be specified for your own property.'
    };
    main.querySelectorAll('.gallery-item.gallery-flip').forEach(card=>{const title=card.querySelector(':scope > .caption h3')?.textContent.toLowerCase().replace(/[.!?]$/,'').trim()||card.querySelector('.gallery-flip-back h3')?.textContent.toLowerCase().replace(/[.!?]$/,'').trim();const p=card.querySelector('.gallery-flip-back p');if(p&&gallery[title])p.textContent=gallery[title];});
    write('.p1-services-grid .full-flip-card',{
      'fence installation':'A finished photograph shows the visible result. For a new fence, turn the image into a line on your own yard sketch. Include the gate route, changes in grade and the post system you want explained in the quote.',
      'fence replacement and removal':'A before photograph is just as useful as the finished view. Show the parts that lean, the old posts and the access the crew would need. The proposal should separate removal, disposal and new construction.',
      'gate installation and replacement':'Photos of a gate help explain the look, but show the approach from both sides too. A mower or vehicle route can change the clear opening, swing and support required for everyday use.',
      'fence repair':'A close-up of damage can miss the condition of the rest of the run. Share a wide view and details of posts, connections and gates so a repair can be compared with replacement.',
      'fence cleaning, staining and maintenance':'Photograph the same fence in sun and shade, then add close-ups of wear and hardware. The material and existing finish determine what cleaning, installed-wood staining or maintenance could reasonably address.'
    });
    write('.p1-options-grid .full-flip-card',{
      'privacy fences':'Use a privacy photograph to identify the view you want screened. Compare a solid vinyl panel and a wood board layout from the same patio angle, with the same height and gate positions.',
      'vinyl fences':'Vinyl photos show very different outcomes: a solid screen, a decorative top or an open picket. Save the style you prefer, then ask how its panels, foundation and gates would follow your line.',
      'wood fences':'A wood photograph captures its character on one day. Discuss the board pattern, ground clearance and finish care that would keep the appearance useful as the material weathers.',
      'aluminum fences':'An open aluminum edge can frame the landscape instead of hiding it. Check the space between pickets, changes in grade and gate operation before using a poolside photo as inspiration.',
      'chain-link fences':'A chain-link photo may look simple, yet mesh, coating, framework and gate width affect the result. Show the route for pets or equipment so the practical details are part of the plan.'
    });
  }

  if(path==='/compare-fences/'){
    write('.p1-services-grid .full-flip-card',{
      'fence installation':'Compare a new installation on the same fence line, height and gate count. A lower figure means little if it leaves out preparation, support or the opening you use most.',
      'fence replacement and removal':'A replacement quote needs two scopes: what comes down and what goes back up. Ask whether old posts and debris are included before comparing a new material price.',
      'gate installation and replacement':'A gate can change the cost and usefulness of every material. Compare clear width, post support, swing and hardware on the same route, not merely the appearance of a gate leaf.',
      'fence repair':'When only one section is damaged, compare a focused repair with replacement of the affected run. Include the condition of adjoining posts and the visual match you can expect.',
      'fence cleaning, staining and maintenance':'The purchase is only part of the comparison. Wood finish care, vinyl cleaning and hardware checks belong in the longer-term decision, especially when an existing fence can be maintained.'
    });
    write('.p1-options-grid .full-flip-card',{
      'privacy fences':'Compare solid wood and vinyl along the same sightline. The useful measure is how much of the patio view each layout screens, not the material name alone.',
      'vinyl fences':'Vinyl spans solid privacy and open picket styles. Compare those styles separately, then review the specified post foundation, gate framing and routine cleaning.',
      'wood fences':'Wood offers natural grain and flexible board layouts. Compare the finished view and the future finish care against the same footprint and number of gates.',
      'aluminum fences':'Aluminum keeps the view open and creates an ornamental edge. Compare picket spacing, grade changes and latch details, especially if the line is part of a pool barrier.',
      'chain-link fences':'Chain-link creates an open, practical boundary. Compare mesh, coating and bottom clearance before deciding whether it meets your pet or access needs.'
    });
  }

  if(path==='/company/about-us/'){
    write('.p1-services-grid .full-flip-card',{
      'fence installation':'The team can start with what the yard needs to do, then explain the proposed line, material, foundation and gates. Ask James and Monica how those choices will appear in your written scope.',
      'fence replacement and removal':'An old fence should not dictate the new result by default. Ideal Fence can discuss what failed, what should be removed and whether the replacement layout better fits the way you use the yard.',
      'gate installation and replacement':'A gate gets used every day. Discuss the route, clear opening, swing and supporting posts with the team so the gate belongs in the plan from the start.',
      'fence repair':'A useful repair discussion begins with the cause, adjoining supports and limits of the fix. Ask how the proposed remedy compares with replacing the affected run.',
      'fence cleaning, staining and maintenance':'For an existing fence, the team can review material, condition and wear before discussing cleaning, installed-wood staining or hardware care. The proposed work should be clear in writing.'
    });
    write('.p1-options-grid .full-flip-card',{
      'privacy fences':'Tell James and Monica which view into the yard feels exposed. Their plan can compare a solid screen and an open section where each serves the way you live.',
      'vinyl fences':'Ask which vinyl style and post system are proposed for your line. The documented Kokomo installation shows why the support beneath the finished white sleeves deserves attention.',
      'wood fences':'Wood can offer a natural screen with a board pattern that suits the home. Discuss its support, appearance as it weathers and finish care before choosing.',
      'aluminum fences':'An ornamental aluminum line can define space without blocking the view. Ask the team how grade, gates and any pool requirements affect the proposed layout.',
      'chain-link fences':'For an everyday enclosure, discuss the mesh, framework, bottom gap and access you need. A practical option still deserves a clear written scope.'
    });
  }

  if(path==='/services/'){
    write('.p1-services-grid .full-flip-card',{
      'fence installation':'Start with the outside problem: privacy at the patio, a dog route or a boundary with an open view. This service plans a new line, material, support and gates as one installation.',
      'fence replacement and removal':'Show what has failed and what still works. This service covers a discussion of the old fence, removal, site access and the new line, so the same problem does not return.',
      'gate installation and replacement':'Describe what needs to pass through and what the current gate does wrong. A manual single or double gate plan reviews clear width, swing, posts, hinges and latch together.',
      'fence repair':'A leaning run, broken panel or difficult gate may have different causes. The service begins with the affected area and its support, then defines the limits of a focused repair.',
      'fence cleaning, staining and maintenance':'Tell the team the material, age and areas of wear. Cleaning, staining an existing installed wood fence and hardware maintenance need different preparation and a clear scope.'
    });
    write('.p1-options-grid .full-flip-card',{
      'privacy fences':'If the service includes a new run, privacy starts with a specific sightline. Compare solid wood and vinyl at the same height, with gates that keep the screened space useful.',
      'vinyl fences':'For a new or replacement installation, choose between solid and open vinyl styles. Include the post foundation, grade and gate framing in the service scope.',
      'wood fences':'Wood gives a new installation a natural character. Its board layout and finish care should be planned alongside posts, gates and any old fence removal.',
      'aluminum fences':'Aluminum can define a new boundary while preserving the view. The installation discussion should address grade, spacing, gate hardware and any applicable pool rules.',
      'chain-link fences':'Chain-link can enclose an everyday route without a solid screen. Review mesh, bottom clearance and gate width as part of the proposed installation.'
    });
  }

  const service=path.match(/^\/services\/([a-z-]+)\/$/)?.[1];
  const serviceOptions={
    'fence-installation':[
      'For a new fence, start at the seat or window that feels exposed. Compare a solid wood and vinyl screen along the same line, then place a gate where it helps rather than interrupting the privacy.',
      'A new vinyl line may be a solid screen or an open picket boundary. Choose the view you want first, then confirm the post foundation, grade treatment and gate framing in the installation plan.',
      'Wood can give a new fence natural texture and flexible board patterns. Decide how much to screen, how the posts will support the run and what finish care you can take on.',
      'An aluminum installation can keep an open view while defining the yard. Review picket gaps, grade, gates and any pool-barrier requirements for the address before finalizing the line.',
      'For a pet or practical boundary, compare chain-link mesh and bottom clearance with the dog’s habits. Plan the gate width and approach with the rest of the new fence.'
    ],
    'fence-replacement-removal':[
      'If the old fence failed to screen the patio, do not repeat its line by default. Compare a wood or vinyl privacy layout after documenting what must be removed and what view needs to change.',
      'Vinyl may change the look and upkeep of a replacement. Separate the removal work from the new panel, post and gate specifications so the proposal describes the whole transition.',
      'Wood can replace a worn run with a different board pattern or height. Review the old post removal, new support and future finish care before choosing the replacement look.',
      'An open aluminum boundary may serve a yard that no longer needs a solid screen. Check existing obstacles, grade and gate routes before deciding whether the old footprint still fits.',
      'Chain-link may be useful when replacement is about a practical enclosure. Compare the mesh, framework and bottom gap against the old fence’s failure and the access you need now.'
    ],
    'gate-installation-replacement':[
      'A privacy fence still needs an opening that works. If replacing a gate, compare the proposed wood or vinyl frame, latch and supporting posts with the existing screen and daily route.',
      'For a vinyl fence, the gate and its support should be planned together. Check clear width, swing and hardware, then ask how the new opening will match the existing panel style.',
      'A wood gate can match a board pattern, but its weight and support matter as much as the look. Measure the route and discuss hinges, latch, posts and finish care.',
      'An aluminum gate should continue the open line while latching reliably. Review grade, swing and picket spacing, especially if the opening is part of a pool barrier.',
      'A chain-link gate can make everyday equipment or pet access easier. Measure the clear opening and approach, then review framework, latch and bottom clearance.'
    ],
    'fence-repair':[
      'A privacy gap may come from a panel, post or gate. Photograph the full run before choosing a matching wood or vinyl piece, and ask what a repair can realistically restore.',
      'A vinyl panel repair depends on the available style and the support behind it. Check adjoining posts and rails before assuming a new panel alone will solve the problem.',
      'Wood can weather differently from a new replacement board. Discuss the damaged area, surrounding posts and expected appearance before approving a focused repair.',
      'For an aluminum run, inspect bent pickets, rails, connections and gate operation. A matching part may be possible, but the support and product fit determine the repair scope.',
      'Chain-link damage can involve mesh, tension, framework or gate hardware. Show the whole affected line so the repair addresses the cause rather than only the visible opening.'
    ],
    'fence-cleaning-staining-maintenance':[
      'A privacy screen looks different when dirt or weathering changes its surface. Identify whether the fence is wood or vinyl before choosing cleaning or existing-wood staining.',
      'Vinyl care usually starts with material-appropriate cleaning and a check of rails, posts and gates. A surface refresh cannot correct a shifting support or damaged component.',
      'For installed wood, inspect the existing coating and condition before discussing cleaning or staining. Preparation and weather affect the finish; damaged boards may need separate attention.',
      'Aluminum care centers on cleaning and hardware checks. Inspect gates, latches and any coating wear before deciding whether maintenance alone addresses the issue.',
      'Chain-link maintenance may involve mesh, coating, tension and gate hardware. Show the worn areas and full run so the care conversation separates surface work from a repair.'
    ]
  }[service];
  if(serviceOptions)write('.p1-options-grid .full-flip-card',Object.fromEntries(optionKeys.map((k,i)=>[k,serviceOptions[i]])));

  const city=path.match(/^\/indiana-fence-company\/([a-z-]+)-indiana-fence-company\/$/)?.[1];
  if(city){
    const local={
      kokomo:['the patio sightline and dog route','the old fence line near the space you use most','the mower or storage route','the adjoining posts and the full run','sun and shade on the existing fence'],
      tipton:['the site plan required for a fence application','the old line against the property sketch','the gate approach on the site plan','the support condition along the damaged run','the existing finish before treatment'],
      marion:['a focused enclosure near the house','whether the old footprint is larger than needed','the everyday path through the yard','the full run beside any damaged section','wear on the material and gate hardware'],
      frankfort:['street-facing sightlines on a corner lot','whether the old line still respects visibility','gate swing near a driveway or sidewalk','the surrounding posts before a panel fix','surface wear and hardware condition'],
      westfield:['recorded easements and any HOA guidance','the old line against the plot plan','gate access within the usable area','connections to the parts that remain','care needs of the existing material'],
      noblesville:['privacy and any separate pool edge','whether the old layout still suits both zones','latches and access around a pool area','the support beneath a damaged section','the finish and operation of gates'],
      greentown:['a property diagram with structures and driveway','what the old fence shows on that diagram','the gate swing and driveway approach','adjacent supports along the affected line','visible wear and a practical care scope'],
      russiaville:['a focused enclosure versus the full boundary','whether an old line encloses the right space','the route from house to yard','what remains sound beside the damage','weathering across the existing run'],
      sharpsville:['the line and current town review sequence','old-post removal within that proposed line','gate placement on the site plan','the limits of repair before a review','surface condition and timing of care'],
      galveston:['patio privacy or a pet enclosure','whether the old fence meets the current need','bottom clearance and everyday gate use','gaps and posts beyond the visible break','material wear and a working latch'],
      walton:['the useful footprint and property documents','whether a smaller replacement line would work','access for equipment and maintenance','the support beside the damaged area','care for the existing fence material']
    }[city];
    const optionLocal={
      kokomo:['the view into a Kokomo patio','the documented Kokomo vinyl foundation as a question for your quote','wood weathering and the look beside the home','an open edge or pool-side layout','a dog route and bottom clearance'],
      tipton:['the view from the patio on the site plan','a solid or open style on the proposed line','finish care for a wood screen','the sightline and current property review','a pet route and gate on the sketch'],
      marion:['a smaller screen near the house','a vinyl panel around the useful footprint','the board pattern and its care','an open boundary that preserves the view','a focused pet enclosure'],
      frankfort:['privacy away from a corner sightline','the vinyl line against any visibility question','a wood screen with a clear gate route','an open view near a street edge','a practical enclosure on the interior side'],
      westfield:['the usable space within easements and HOA guidance','the vinyl line against the plot plan','wood care in the selected yard area','an open edge that keeps a view','a pet enclosure with clear access'],
      noblesville:['privacy near the house and separate pool questions','a vinyl style beside any pool area','wood screening with a gate route','the pool barrier and latch requirements','a separate pet area if that is the goal'],
      greentown:['the view to screen on the property diagram','vinyl along the sketched line','wood near the house and driveway','an open edge beside the landscape','a pet route and gate swing'],
      russiaville:['a focused screen rather than the whole boundary','vinyl around the space used most','wood grain and finish care','an open line where the view matters','a dog area and daily gate route'],
      sharpsville:['a privacy line in the town review plan','vinyl on the submitted site sketch','wood finish care and gate layout','an open boundary on the proposed line','a utility or pet enclosure with clear access'],
      galveston:['the view into the patio','solid and open vinyl styles for the yard','a wood screen and its upkeep','an open edge that keeps the view','a dog boundary with bottom gaps checked'],
      walton:['the patio in the useful footprint','vinyl on a focused rather than full-yard line','wood care within the chosen area','an open edge and equipment access','a practical pet or utility enclosure']
    }[city];
    if(local&&optionLocal){
      const serviceBase=[
        'For a new installation, begin with {cue}. Map the line, height, supports and gates before comparing a finished material.',
        'For replacement, document {cue}. Separate what comes down, what remains and what the new fence needs to solve in the quote.',
        'For a manual gate, show {cue}. Review clear opening, swing, latch and posts against the route you use each day.',
        'For repair, photograph {cue}. A wider view helps the team discuss whether a focused fix or replacement of the run makes more sense.',
        'For cleaning, staining or maintenance, show {cue}. Preparation depends on the material and its condition; ask what the proposed care can address.'
      ];
      const optionBase=[
        'A privacy screen works best when you identify {cue}. Compare solid wood and vinyl from the same view and include the gate in the line.',
        'Vinyl can screen a space or keep it open. Consider {cue} while discussing the panel style, post foundation, grade and gate details for this property.',
        'Wood offers a natural look with finish care to plan. Check {cue} before settling on a board pattern, support and gate layout.',
        'Aluminum defines an open edge. Consider {cue}, then review picket spacing, grade and gates; confirm any pool rules for the actual address.',
        'Chain-link makes a practical open enclosure. Use {cue} to discuss mesh, bottom gap, framework and an opening that fits daily access.'
      ];
      const serviceCopy=Object.fromEntries(serviceKeys.map((k,i)=>[k,serviceBase[i].replace('{cue}',local[i])]));
      const optionCopy=Object.fromEntries(optionKeys.map((k,i)=>[k,optionBase[i].replace('{cue}',optionLocal[i])]));
      write('.p1-services-grid .full-flip-card',serviceCopy);
      write('.p1-options-grid .full-flip-card',optionCopy);
    }
  }
})();
