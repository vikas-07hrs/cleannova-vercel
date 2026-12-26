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
            <span class="section-label">${tr("OUR GLOBAL PRESENCE","ONZE WERELDWIJDE AANWEZIGHEID")}</span>
            <h2 class="section-title" id="presence-title">${tr("Our Global Presence","Onze wereldwijde aanwezigheid")}</h2>
            <p class="section-desc">${tr("Connecting services and opportunities across borders.","Diensten en kansen verbinden over grenzen heen.")}</p>
          </div>
          <div class="hd-presence-grid">
            <div class="hd-presence-visual">
              <img src="/images/world-map.svg" alt="${tr("World map","Wereldkaart")}" loading="lazy">
            </div>
            <div class="hd-presence-content">
              <div class="hd-presence-highlight">
                <span class="hd-presence-badge">${tr("Primary market","Primair marktgebied")}</span>
                <h3>${tr("The Netherlands","Nederland")}</h3>
                <p>${tr("Holland Diensten operates across the Netherlands, delivering home, property and sustainable energy services for residential and commercial clients.","Holland Diensten is actief in heel Nederland en levert diensten voor woningen, vastgoed en duurzame energie aan particuliere en zakelijke klanten.")}</p>
              </div>
              <div class="hd-presence-card">
                <span class="hd-presence-card-label">${tr("Verified location","Geverifieerde locatie")}</span>
                <h4>Den Haag, Netherlands</h4>
                <p>Landrestraat 1049, 2551 BR Den Haag, Netherlands</p>
                <p>${tr("Phone: +31 6 4129 8894","Telefoon: +31 6 4129 8894")} &middot; ${tr("Email: info@hollanddiensten.com","E-mail: info@hollanddiensten.com")}</p>
              </div>
            </div>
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
            </article>`).join("")}</div>` : `<div class="hd-empty-state"><span class="hd-empty-icon" aria-hidden="true">+</span><h3>${tr("Project portfolio in preparation","Projectportfolio in voorbereiding")}</h3><p>${tr("Approved project photography and descriptions will appear here once supplied by the company. Stock photography is not presented as completed company work.","Goedgekeurde projectfoto's en beschrijvingen verschijnen hier zodra het bedrijf deze aanlevert. Stockfoto's worden niet gepresenteerd als afgerond bedrijfswerk.")}</p></div>`}
        </div>
      </section>

      <section class="hd-reviews" id="reviews" aria-labelledby="reviews-title">
        <div class="container hd-reviews-inner">
          <div><span class="section-label">${tr("CLIENT FEEDBACK","KLANTERVARINGEN")}</span><h2 class="section-title" id="reviews-title">${tr("What Our Clients Say","Wat onze klanten zeggen")}</h2><p class="section-desc">${tr("Customer feedback matters. We will publish reviews only when the original source and permission to display them have been confirmed.","Klantfeedback is belangrijk. We publiceren beoordelingen alleen wanneer de oorspronkelijke bron en toestemming voor publicatie zijn bevestigd.")}</p></div>
          <div class="hd-empty-review"><span aria-hidden="true">"</span><strong>${tr("Reviews coming soon","Beoordelingen volgen binnenkort")}</strong><p>${tr("No verified public reviews have been added yet.","Er zijn nog geen geverifieerde openbare beoordelingen toegevoegd.")}</p></div>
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
      button.textContent = tr("Sending...","Verzenden...");
      try {
        const data = Object.fromEntries(new FormData(form).entries());
        const res = await fetch("/api/partnerships", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
        const result = await res.json();
        if (!res.ok) throw new Error(result.error || "Failed");
        status.textContent = tr("Enquiry sent.","Aanvraag verzonden.");
        form.reset();
      } catch (err) {
        status.textContent = tr("Something went wrong.","Er is iets misgegaan.");
        console.error(err);
      } finally {
        button.disabled = false;
        button.textContent = original;
      }
    });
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

  new MutationObserver(() => render()).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  render();
})();
PYEOF