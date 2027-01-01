(() => {
  const towns = [
    ['Kokomo', 400, 280],
    ['Tipton', 385, 390],
    ['Marion', 560, 150],
    ['Frankfort', 210, 330, 'end'],
    ['Westfield', 300, 480, 'end'],
    ['Noblesville', 440, 495],
    ['Greentown', 515, 265],
    ['Russiaville', 300, 250, 'end'],
    ['Sharpsville', 480, 360],
    ['Galveston', 345, 195],
    ['Walton', 265, 110, 'end'],
  ];
  const pinIcon = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>';

  document.querySelectorAll('#main .with-area-map').forEach((section, index) => {
    const lightMap = location.pathname.replace(/\/$/, '') === '/company/about-us';
    const heading = section.querySelector('.p1-heading');
    const cityGrid = section.querySelector('.p1-city-grid');
    const map = section.querySelector('.local-map');
    const mapLink = map?.querySelector(':scope > a');
    if (!cityGrid || !mapLink || !/^where we work\.?$/i.test(heading?.querySelector('h2')?.textContent.trim())) return;

    section.classList.add('service-area-map');
    if (lightMap) section.classList.add('service-area-map-light');
    section.id ||= 'where-we-work';
    const eyebrow = document.createElement('span');
    eyebrow.className = 'service-map-eyebrow';
    eyebrow.textContent = 'Service areas';
    heading.prepend(eyebrow);

    const cityLinks = new Map();
    cityGrid.querySelectorAll(':scope > a').forEach(link => {
      const city = link.textContent.trim().match(/^(.+), IN\b/)?.[1];
      const pin = document.createElement('span');
      pin.className = 'service-map-pin';
      pin.setAttribute('aria-hidden', 'true');
      if (city) {
        cityLinks.set(city, link);
        pin.innerHTML = pinIcon;
      } else {
        link.classList.add('service-map-contact');
      }
      const label = document.createElement('span');
      label.className = 'service-map-city-label';
      const arrow = link.querySelector(':scope > span[aria-hidden]');
      [...link.childNodes].filter(node => node !== arrow).forEach(node => label.append(node));
      link.prepend(pin, label);
    });

    const origin = towns[0];
    const destinations = towns.slice(1).filter(([city]) => cityLinks.has(city));
    const gridId = `service-map-grid-${index}`;
    const coverageId = `service-map-coverage-${index}`;
    const preview = document.createElement('div');
    preview.className = 'service-map-preview';
    preview.innerHTML = `
      <svg class="service-map-illustration" viewBox="0 0 720 620" preserveAspectRatio="xMidYMid slice" role="group" aria-label="Interactive service-area map">
        <defs>
          <pattern id="${gridId}" width="${lightMap ? 72 : 36}" height="${lightMap ? 72 : 36}" patternUnits="userSpaceOnUse"><path d="${lightMap ? 'M72 0H0V72' : 'M36 0H0V36'}" fill="none" stroke="${lightMap ? '#d7dde7' : '#fff'}" stroke-opacity="${lightMap ? '.8' : '.045'}"/></pattern>
          <radialGradient id="${coverageId}"><stop stop-color="#1d4ed8" stop-opacity=".35"/><stop offset="1" stop-color="#1d4ed8" stop-opacity=".04"/></radialGradient>
        </defs>
        <rect width="720" height="620" fill="url(#${gridId})"/>
        ${lightMap ? '<path class="service-map-light-roads" d="M0 290 720 271M386 0 400 280 447 400 430 620" fill="none" stroke="#d1d5db" stroke-width="3"/>' : `<path d="M0 500C140 470 220 500 330 460S520 410 720 450" fill="none" stroke="#1e3a8a" stroke-opacity=".6" stroke-width="10"/>
        <g fill="none" stroke="#1f2937" stroke-linecap="round" stroke-width="10"><path d="M400 0V620M0 280H720M120 620L400 280 660 0M60 100L400 280 720 560"/></g>
        <g fill="none" stroke="#374151" stroke-width="2"><path d="M0 400H720M0 165H720M250 0V620M560 0V620M0 540H720"/></g>
        <circle cx="400" cy="300" r="215" fill="url(#${coverageId})" stroke="#3b82f6" stroke-opacity=".45" stroke-width="1.5" stroke-dasharray="5 7"/>`}
        ${destinations.map(([city, x, y]) => `<path class="service-map-route" data-route="${city}" d="M${origin[1]} ${origin[2]}L${x} ${y}" pathLength="1" fill="none" stroke="#3b82f6" stroke-width="3" stroke-linecap="round"/>`).join('')}
        <g class="service-map-home service-map-marker" data-town="Kokomo" tabindex="0" role="button" aria-label="Select Kokomo" aria-pressed="true">
          <rect class="service-map-marker-target" x="356" y="252" width="88" height="77" rx="12"/>
          <circle cx="400" cy="280" r="21" fill="#1d4ed8" opacity=".48"/>
          <circle cx="400" cy="280" r="13" fill="#1d4ed8" stroke="#fff" stroke-width="4"/>
          <text x="400" y="318" text-anchor="middle">Kokomo</text>
        </g>
        ${destinations.map(([city, x, y, alignment = 'start']) => `<g class="service-map-town service-map-marker" data-town="${city}" tabindex="0" role="button" aria-label="Select ${city}" aria-pressed="false">
          <rect class="service-map-marker-target" x="${alignment === 'end' ? x - city.length * 9 - 24 : x - 20}" y="${y - 24}" width="${city.length * 9 + 44}" height="48" rx="12"/>
          <circle class="service-map-halo" cx="${x}" cy="${y}" r="14"/>
          <circle class="service-map-dot" cx="${x}" cy="${y}" r="6"/>
          <text x="${x + (alignment === 'end' ? -13 : 13)}" y="${y + 5}" text-anchor="${alignment}">${city}</text>
        </g>`).join('')}
      </svg>
      ${lightMap ? `<div class="service-map-caption"><div><strong>500 Reynolds Dr</strong><small>Kokomo, IN 46902, USA</small></div></div><div class="service-map-destination"><span class="service-map-pin">${pinIcon}</span>Kokomo team to <strong aria-live="polite">Kokomo</strong></div>` : `<div class="service-map-caption"><span class="service-map-pin">${pinIcon}</span><div aria-live="polite"><strong></strong><small></small></div></div>`}`;
    map.querySelector('iframe')?.remove();
    map.prepend(preview);

    const name = preview.querySelector(lightMap ? '.service-map-destination strong' : 'strong');
    const subtitle = preview.querySelector('small');
    const routes = preview.querySelectorAll('[data-route]');
    const markers = preview.querySelectorAll('[data-town]');
    const originalMapHref = mapLink.getAttribute('href');
    const originalMapLabel = mapLink.textContent;
    let pinnedCity = origin[0];
    let selectedCity;
    let hoveredCity;

    function selectCity(city) {
      if (city === selectedCity) return;
      selectedCity = city;
      cityLinks.forEach((link, label) => link.classList.toggle('is-selected', label === city));
      routes.forEach(route => route.classList.toggle('is-selected', route.dataset.route === city));
      markers.forEach(marker => marker.classList.toggle('is-selected', marker.dataset.town === city));
      name.textContent = city;
      if (!lightMap) subtitle.textContent = `${city}, IN, USA`;
      mapLink.href = city === origin[0]
        ? originalMapHref
        : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${city}, Indiana`)}`;
      mapLink.textContent = city === origin[0] ? originalMapLabel : `Open the ${city} area map`;
    }

    function restoreSelection() {
      const focusedCity = [...cityLinks].find(([, link]) => link === document.activeElement)?.[0];
      selectCity(hoveredCity || focusedCity || pinnedCity);
    }

    markers.forEach(marker => {
      function pinCity() {
        pinnedCity = marker.dataset.town;
        markers.forEach(pin => pin.setAttribute('aria-pressed', String(pin === marker)));
        selectCity(pinnedCity);
      }

      marker.addEventListener('click', pinCity);
      marker.addEventListener('keydown', event => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        pinCity();
      });
    });

    cityLinks.forEach((link, city) => {
      link.addEventListener('pointerenter', event => {
        if (event.pointerType !== 'mouse') return;
        hoveredCity = city;
        selectCity(city);
      });
      link.addEventListener('focus', () => selectCity(city));
    });
    cityGrid.addEventListener('pointerleave', () => {
      hoveredCity = undefined;
      restoreSelection();
    });
    cityGrid.addEventListener('focusout', event => {
      if (!cityGrid.contains(event.relatedTarget)) {
        selectCity(hoveredCity || pinnedCity);
      }
    });
    selectCity(origin[0]);
  });
})();
