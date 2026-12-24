/* Holland Diensten – homepage enhancements.
   Project/review data intentionally stays empty until approved company evidence is supplied. */
(() => {
  "use strict";
  const projects = [];
  let activeFilter = "all";
  const root = document.createElement("div");
  root.id = "extra";
  const group = document.getElementById("group");
  if (!group || document.getElementById("extra")) return;
  const oldWhy = document.getElementById("why-us");
  if (oldWhy) oldWhy.remove();
  group.after(root);

  const isNL = () => document.documentElement.lang === "nl";
  const tr = (en, nl) => isNL() ? nl : en;
  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, c => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[c]));

  const filters = () => [
    ["all",tr("All projects","Alle projecten")],
    ["jersey","Jersey"],
    ["nl",tr("Netherlands","Nederland")],
    ["cleaning",tr("Cleaning","Schoonmaak")],
    ["logistics",tr("Logistics","Logistiek")],
    ["maintenance",tr("Maintenance","Onderhoud")],
    ["electrical",tr("Electrical","Elektra")],
    ["plumbing",tr("Plumbing","Loodgieterswerk")],
    ["decorating",tr("Decorating","Schilderwerk")]
  ];

  function render() {
    const visible = projects.filter(p => activeFilter === "all" || p.country === activeFilter || p.category === activeFilter);
    root.innerHTML = `
      <section class="hd-presence" id="presence" aria-labelledby="presence-title">
        <div class="container">
          <div class="hd-section-head">
            <span class="section-label">${tr("WHERE WE WORK","WERKGEBIED")}</span>
            <h2 class="section-title" id="presence-title">${tr("International Experience. Local Commitment.","Internationale ervaring. Lokale betrokkenheid.")}</h2>
            <p class="section-desc">${tr("Connecting local services with international business experience.","Lokale diensten verbinden met internationale zakelijke ervaring.")}</p>
          </div>
          <div class="hd-map-toolbar" role="group" aria-label="${tr("Location map controls","Besturing kaartlocaties")}">
            <button type="button" data-map-view="netherlands">${tr("View Netherlands","Bekijk Nederland")}</button>
            <button type="button" data-map-view="jersey">${tr("View Jersey","Bekijk Jersey")}</button>
            <button type="button" data-map-view="all">${tr("View All Locations","Bekijk alle locaties")}</button>
          </div>
          <div class="hd-map-layout">
            <div id="hdLocationMap" class="hd-location-map" role="region" aria-label="${tr("Interactive map of current operations and previous experience","Interactieve kaart van huidige activiteiten en eerdere ervaring")}"></div>
            <aside class="hd-map-panel" aria-label="${tr("Map location filters","Locatiefilters van kaart")}">
              <div class="hd-map-filter">
                <label><input type="checkbox" value="operations" checked> ${tr("Current Operations","Huidige activiteiten")}</label>
                <label><input type="checkbox" value="previous" checked> ${tr("Previous Projects","Vorige projecten")}</label>
                <label><input type="checkbox" value="future" checked> ${tr("Future Expansion Markets","Toekomstige uitbreidingsmarkten")}</label>
              </div>
              <div class="hd-map-legend" aria-label="${tr("Map legend","Kaartlegenda")}">
                <span><i class="hd-legend-current"></i>${tr("Current Operations","Huidige activiteiten")}</span>
                <span><i class="hd-legend-previous"></i>${tr("Previous Projects","Vorige projecten")}</span>
                <span><i class="hd-legend-future"></i>${tr("Future Expansion","Toekomstige uitbreiding")} (${tr("proposed","voorgesteld")})</span>
              </div>
            </aside>
          </div>
          <div class="hd-location-grid">
            <article class="hd-location-card hd-location-current">
              <span class="hd-status">${tr("Current operations","Huidige activiteiten")}</span>
              <div class="hd-location-image" role="img" aria-label="${tr("Historic Amsterdam canal houses beside a waterway","Historische Amsterdamse grachtenpanden aan het water")}"></div>
              <div class="hd-location-copy"><span class="hd-country">01 / NETHERLANDS</span><h3>${tr("The Netherlands","Nederland")}</h3><p>${tr("Holland Diensten’ current business focus, supporting residential and commercial requirements across its service categories.","De huidige bedrijfsfocus van Holland Diensten, met ondersteuning voor particuliere en zakelijke behoeften binnen de diensten.")}</p></div>
            </article>
            <article class="hd-location-card">
              <span class="hd-status hd-status-muted">${tr("Previous experience","Eerdere ervaring")}</span>
              <div class="hd-location-image hd-jersey-image" role="img" aria-label="${tr("Seascape at Le Hocq on the Jersey coast","Zeegezicht bij Le Hocq aan de kust van Jersey")}"></div>
              <div class="hd-location-copy"><span class="hd-country">02 / JERSEY</span><h3>Jersey</h3><p>${tr("Previous business experience. Individual project details and photographs will be published after company verification and approval.","Eerdere zakelijke ervaring. Projectdetails en foto's worden gepubliceerd na verificatie en goedkeuring door het bedrijf.")}</p></div>
            </article>
            <article class="hd-location-card hd-location-future">
              <span class="hd-status hd-status-muted">${tr("Future opportunities","Toekomstige mogelijkheden")}</span>
              <div class="hd-location-copy"><span class="hd-country">03 / INTERNATIONAL</span><h3>${tr("Further markets","Andere markten")}</h3><p>${tr("A framework for future expansion. No additional offices, clients or active markets are claimed here.","Een kader voor toekomstige uitbreiding. Er worden hier geen extra kantoren, klanten of actieve markten geclaimd.")}</p></div>
            </article>
          </div>
        </div>
      </section>

      <section class="hd-projects" id="projects" aria-labelledby="projects-title">
        <div class="container">
          <div class="hd-section-head">
            <span class="section-label">${tr("SELECTED WORK","PROJECTEN")}</span>
            <h2 class="section-title" id="projects-title">${tr("Our Work Across Locations","Ons werk op verschillende locaties")}</h2>
            <p class="section-desc">${tr("A growing portfolio of approved work. Only verified projects will be displayed.","Een groeiend portfolio van goedgekeurd werk. Alleen geverifieerde projecten worden getoond.")}</p>
          </div>
          <div class="hd-filter-list" role="group" aria-label="${tr("Filter projects","Projecten filteren")}">
            ${filters().map(([key,label]) => `<button type="button" data-filter="${key}" aria-pressed="${key===activeFilter}">${label}</button>`).join("")}
          </div>
          ${visible.length ? `<div class="hd-project-grid">${visible.map(project => `
            <article class="hd-project-card">
              ${(project.images||[]).map(image => `<img src="${escapeHtml(image)}" alt="${escapeHtml(project.title?.[isNL()?1:0]||"Project image")}" loading="lazy">`).join("")}
              <div><span>${escapeHtml(project.countryLabel||"")}</span><h3>${escapeHtml(project.title?.[isNL()?1:0]||"")}</h3><p>${escapeHtml(project.text?.[isNL()?1:0]||"")}</p></div>
            </article>`).join("")}</div>` : `<div class="hd-empty-state"><span class="hd-empty-icon" aria-hidden="true">＋</span><h3>${tr("Project portfolio in preparation","Projectportfolio in voorbereiding")}</h3><p>${tr("Approved project photography and descriptions will appear here once supplied by the company. Stock photography is not presented as completed company work.","Goedgekeurde projectfoto's en beschrijvingen verschijnen hier zodra het bedrijf deze aanlevert. Stockfoto's worden niet gepresenteerd als afgerond bedrijfswerk.")}</p></div>`}
        </div>
      </section>

      <section class="hd-reviews" id="reviews" aria-labelledby="reviews-title">
        <div class="container hd-reviews-inner">
          <div><span class="section-label">${tr("CLIENT FEEDBACK","KLANTERVARINGEN")}</span><h2 class="section-title" id="reviews-title">${tr("What Our Clients Say","Wat onze klanten zeggen")}</h2><p class="section-desc">${tr("Customer feedback matters. We will publish reviews only when the original source and permission to display them have been confirmed.","Klantfeedback is belangrijk. We publiceren beoordelingen alleen wanneer de oorspronkelijke bron en toestemming voor publicatie zijn bevestigd.")}</p></div>
          <div class="hd-empty-review"><span aria-hidden="true">“</span><strong>${tr("Reviews coming soon","Beoordelingen volgen binnenkort")}</strong><p>${tr("No verified public reviews have been added yet.","Er zijn nog geen geverifieerde openbare beoordelingen toegevoegd.")}</p></div>
        </div>
      </section>

      <section class="hd-why" id="why-us" aria-labelledby="why-title">
        <div class="container">
          <div class="hd-section-head"><span class="section-label">${tr("THE HOLLAND DIENSTEN APPROACH","ONZE AANPAK")}</span><h2 class="section-title" id="why-title">${tr("Why Choose Holland Diensten?","Waarom Holland Diensten?")}</h2></div>
          <div class="hd-benefit-grid">
            ${[
              [tr("01","01"),tr("Multiple service categories","Meerdere dienstcategorieën"),tr("A range of property and business support services in one place.","Diverse diensten voor vastgoed en bedrijven op één plek.")],
              [tr("02","02"),tr("Residential & commercial","Particulier & zakelijk"),tr("Support for both home and business requirements.","Ondersteuning voor particuliere en zakelijke behoeften.")],
              [tr("03","03"),tr("Practical solutions","Praktische oplossingen"),tr("A straightforward approach focused on understanding the requirement.","Een duidelijke aanpak gericht op het begrijpen van uw behoefte.")],
              [tr("04","04"),tr("Clear communication","Heldere communicatie"),tr("A clear enquiry process to discuss scope and expectations.","Een helder aanvraagproces om omvang en verwachtingen te bespreken.")],
              [tr("05","05"),tr("International perspective","Internationaal perspectief"),tr("A Netherlands business focus informed by previous international experience.","Een Nederlandse bedrijfsfocus met eerdere internationale ervaring.")]
            ].map(([num,title,desc])=>`<article class="hd-benefit"><span>${num}</span><div><h3>${title}</h3><p>${desc}</p></div></article>`).join("")}
          </div>
        </div>
      </section>

      <section class="hd-process" id="how-it-works" aria-labelledby="process-title">
        <div class="container">
          <div class="hd-section-head"><span class="section-label">${tr("A SIMPLE PROCESS","EEN EENVOUDIG PROCES")}</span><h2 class="section-title" id="process-title">${tr("From Enquiry to a Clear Plan","Van aanvraag naar een duidelijk plan")}</h2></div>
          <ol class="hd-process-grid">
            ${[
              [tr("01","01"),tr("Choose your service","Kies uw dienst"),tr("Select the service that best matches your requirement.","Kies de dienst die het beste bij uw behoefte past.")],
              [tr("02","02"),tr("Tell us what you need","Vertel ons wat u nodig heeft"),tr("Share the location, scope and relevant details.","Deel de locatie, omvang en relevante details.")],
              [tr("03","03"),tr("Submit your enquiry","Verstuur uw aanvraag"),tr("Send your request through the enquiry form.","Verstuur uw aanvraag via het formulier.")],
              [tr("04","04"),tr("Discuss the details","Bespreek de details"),tr("The next steps can be discussed based on your requirements.","De vervolgstappen kunnen op basis van uw wensen worden besproken.")]
            ].map(([num,title,desc])=>`<li><span>${num}</span><h3>${title}</h3><p>${desc}</p></li>`).join("")}
          </ol>
        </div>
      </section>

      <section class="hd-partnership" id="partner" aria-labelledby="partner-title">
        <div class="container hd-partnership-grid">
          <div><span class="section-label">${tr("WORK WITH US","SAMENWERKEN")}</span><h2 class="section-title" id="partner-title">${tr("Let's Build Something Together","Laten we samen iets opbouwen")}</h2><p>${tr("We welcome enquiries from property managers, commercial property owners, logistics companies, contractors, suppliers and potential international partners.","We ontvangen graag aanvragen van vastgoedbeheerders, commerciële vastgoedeigenaren, logistieke bedrijven, aannemers, leveranciers en potentiële internationale partners.")}</p><a class="hd-text-link" href="#contact">${tr("Discuss a requirement","Bespreek uw wensen")} <span aria-hidden="true">↗</span></a></div>
          <form class="hd-partner-form" id="hdPartnerForm">
            <h3>${tr("Partnership enquiry","Samenwerkingsaanvraag")}</h3>
            <div class="hd-form-grid">
              <label>${tr("Name","Naam")}<input name="name" required maxlength="120" autocomplete="name"></label>
              <label>${tr("Company","Bedrijf")}<input name="company" required maxlength="160" autocomplete="organization"></label>
              <label>${tr("Business email","Zakelijk e-mailadres")}<input name="email" type="email" required maxlength="200" autocomplete="email"></label>
              <label>${tr("Country","Land")}<input name="country" required maxlength="80" autocomplete="country-name"></label>
              <label class="hd-full">${tr("Partnership type","Type samenwerking")}<select name="type" required><option value="">${tr("Select an option","Selecteer een optie")}</option><option>Property management</option><option>Logistics</option><option>Contracting</option><option>Supplier</option><option>Business partnership</option><option>Other</option></select></label>
              <label class="hd-full">${tr("Message","Bericht")}<textarea name="message" rows="4" required maxlength="2000"></textarea></label>
            </div>
            <label class="hd-consent"><input type="checkbox" name="consent" value="yes" required><span>${tr("I agree to be contacted about this enquiry and acknowledge the Privacy Policy.","Ik ga ermee akkoord dat er contact met mij wordt opgenomen over deze aanvraag en erken het privacybeleid.")}</span></label>
            <input name="website" class="hd-honeypot" tabindex="-1" autocomplete="off" aria-hidden="true">
            <button type="submit">${tr("Send partnership enquiry","Verstuur samenwerkingsaanvraag")} <span aria-hidden="true">→</span></button>
            <p class="hd-form-status" role="status" aria-live="polite"></p>
          </form>
        </div>
      </section>
    `;
    bindPartnerForm();
    bindNavLinks();
    initLocationMap();
  }

  function bindNavLinks() {
    const nav = document.querySelector("header nav");
    if (!nav) return;
    const links = [
      ["#presence",tr("Global Presence","Internationale aanwezigheid")],
      ["#projects",tr("Projects","Projecten")],
      ["#reviews",tr("Reviews","Beoordelingen")],
      ["#partner",tr("Partnerships","Samenwerkingen")]
    ];
    if (!nav.dataset.hdEnhanced) {
      links.forEach(([href,label]) => {
        const a = document.createElement("a");
        a.href = href; a.dataset.hdNav = href; nav.appendChild(a);
      });
      nav.dataset.hdEnhanced = "true";
    }
    links.forEach(([href,label]) => {
      const a = nav.querySelector(`[data-hd-nav="${href}"]`);
      if (a) a.textContent = label;
    });
  }

  function initLocationMap() {
    const mapElement = document.getElementById("hdLocationMap");
    if (!mapElement || typeof window.L === "undefined") return;

    if (mapElement._leaflet_map) {
      mapElement._leaflet_map.remove();
      mapElement._leaflet_map = null;
    }

    const map = window.L.map(mapElement, {
      scrollWheelZoom: true,
      dragging: true,
      tap: true,
      zoomControl: true
    });
    mapElement._leaflet_map = map;

    // The tile provider is isolated here so it can be changed later.
    const tileUrl = window.HD_MAP_TILE_URL || "https://tile.openstreetmap.de/{z}/{x}/{y}.png";
    window.L.tileLayer(tileUrl, {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a>'
    }).addTo(map);

    const markerIcon = (category) => window.L.divIcon({
      className: "",
      html: `<div class="hd-map-marker hd-marker-${category}" aria-hidden="true"><span></span></div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 27],
      popupAnchor: [0, -24]
    });

    const locationLayers = {
      operations: window.L.layerGroup(),
      previous: window.L.layerGroup(),
      future: window.L.layerGroup()
    };

    const nlCountry = window.L.marker([52.1326, 5.2913], {
      icon: markerIcon("current"),
      title: tr("Netherlands country location","Locatie van Nederland")
    }).bindPopup(`<div class="hd-map-popup"><strong>${tr("Netherlands","Nederland")}</strong><span>${tr("Current Operations — country reference point","Huidige activiteiten — landreferentiepunt")}</span></div>`);
    const amsterdam = window.L.marker([52.3676, 4.9041], {
      icon: markerIcon("current"),
      title: tr("Amsterdam reference marker","Referentiepunt Amsterdam")
    }).bindPopup(`<div class="hd-map-popup"><strong>Amsterdam</strong><span>${tr("Geographical reference — not shown as a registered office","Geografische referentie — niet weergegeven als geregistreerd kantoor")}</span></div>`);
    const jersey = window.L.marker([49.2144, -2.1313], {
      icon: markerIcon("previous"),
      title: tr("Jersey previous experience","Jersey eerdere ervaring")
    }).bindPopup(`<div class="hd-map-popup"><strong>Jersey</strong><span>${tr("Previous Projects / Business Experience — not a current office","Vorige projecten / zakelijke ervaring — geen huidig kantoor")}</span></div>`);

    nlCountry.addTo(locationLayers.operations);
    amsterdam.addTo(locationLayers.operations);
    jersey.addTo(locationLayers.previous);

    Object.values(locationLayers).forEach(layer => layer.addTo(map));
    map.fitBounds(window.L.latLngBounds([
      [52.1326, 5.2913],
      [52.3676, 4.9041],
      [49.2144, -2.1313]
    ]), { padding: [38, 38], maxZoom: 7 });

    root.querySelectorAll("[data-map-view]").forEach(button => {
      button.addEventListener("click", () => {
        if (button.dataset.mapView === "jersey") {
          map.setView([49.2144, -2.1313], 9, { animate: true });
        } else if (button.dataset.mapView === "netherlands") {
          map.fitBounds(window.L.latLngBounds([[52.1326, 5.2913], [52.3676, 4.9041]]), {
            padding: [45, 45],
            maxZoom: 7,
            animate: true
          });
        } else {
          map.fitBounds(window.L.latLngBounds([
            [52.1326, 5.2913],
            [52.3676, 4.9041],
            [49.2144, -2.1313]
          ]), { padding: [38, 38], maxZoom: 7, animate: true });
        }
      });
    });

    root.querySelectorAll(".hd-map-filter input").forEach(input => {
      input.addEventListener("change", () => {
        const category = input.value;
        if (!locationLayers[category]) return;
        if (input.checked) locationLayers[category].addTo(map);
        else map.removeLayer(locationLayers[category]);
      });
    });

    window.setTimeout(() => map.invalidateSize(), 120);
  }

  function bindPartnerForm() {
    const form = document.getElementById("hdPartnerForm");
    if (!form || form.dataset.bound) return;
    form.dataset.bound = "true";
    form.addEventListener("submit", async event => {
      event.preventDefault();
      const button = form.querySelector("button");
      const status = form.querySelector(".hd-form-status");
      const original = button.textContent;
      button.disabled = true;
      status.textContent = tr("Sending…","Verzenden…");
      try {
        const body = Object.fromEntries(new FormData(form));
        const response = await fetch("/api/partnerships", {
          method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(body)
        });
        const result = await response.json().catch(()=>({}));
        if (!response.ok) throw new Error(result.error || "Submission failed");
        form.reset();
        status.textContent = tr("Thank you. Your enquiry has been received.","Bedankt. Uw aanvraag is ontvangen.");
      } catch (error) {
        status.textContent = tr("Your enquiry could not be submitted. Please try again later or use the contact details in the footer.","Uw aanvraag kon niet worden verzonden. Probeer het later opnieuw of gebruik de contactgegevens in de footer.");
      } finally {
        button.disabled = false;
        button.textContent = original;
      }
    });
  }

  root.addEventListener("click", event => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    activeFilter = button.dataset.filter;
    render();
  });
  new MutationObserver(() => render()).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  render();
})();
