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
    ["all",tr("All projects", "All projects")],
    ["jersey","Jersey"],
    ["nl",tr("Netherlands", "Netherlands")],
    ["cleaning",tr("Cleaning", "Cleaning")],
    ["logistics",tr("Logistics", "Logistics")],
    ["maintenance",tr("Maintenance", "Maintenance")],
    ["electrical",tr("Electrical", "Electrical")],
    ["plumbing",tr("Plumbing", "Plumbing")],
    ["decorating",tr("Decorating", "Decorating")]
  ];

  function render() {
    const visible = projects.filter(p => activeFilter === "all" || p.country === activeFilter || p.category === activeFilter);
    root.innerHTML = `
      <section class="hd-presence" id="presence" aria-labelledby="presence-title">
        <div class="container">
          <div class="hd-section-head">
            <span class="section-label">${tr("OUR GLOBAL PRESENCE", "OUR GLOBAL PRESENCE")}</span>
            <h2 class="section-title" id="presence-title">${tr("Our Global Presence", "Our Global Presence")}</h2>
            <p class="section-desc">${tr("Connecting services and opportunities across borders.", "Connecting services and opportunities across borders.")}</p>
          </div>
          <div class="hd-presence-grid">
            <div class="hd-presence-visual">
              <img src="/images/world-map.svg" alt="${tr("World map", "World map")}" loading="lazy">
            </div>
            <div class="hd-presence-content">
              <div class="hd-presence-highlight">
                <span class="hd-presence-badge">${tr("Primary market", "Primary market")}</span>
                <h3>${tr("The Netherlands", "The Netherlands")}</h3>
                <p>${tr("Holland Diensten operates across the Netherlands, delivering home, property and sustainable energy services for residential and commercial clients.", "Holland Diensten operates across the Netherlands, delivering home, property and sustainable energy services for residential and commercial clients.")}</p>
              </div>
              <div class="hd-presence-card">
                <span class="hd-presence-card-label">${tr("Verified location", "Verified location")}</span>
                <h4>Den Haag, Netherlands</h4>
                <p>Landrestraat 1049, 2551 BR Den Haag, Netherlands</p>
                <p>${tr("Phone: +31 6 4129 8894", "Phone: +31 6 4129 8894")} &middot; ${tr("Email: info@hollanddiensten.com", "Email: info@hollanddiensten.com")}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="hd-projects" id="projects" aria-labelledby="projects-title">
        <div class="container">
          <div class="hd-section-head">
            <span class="section-label">${tr("SELECTED WORK", "SELECTED WORK")}</span>
            <h2 class="section-title" id="projects-title">${tr("Our Work Across Locations", "Our Work Across Locations")}</h2>
            <p class="section-desc">${tr("A growing portfolio of approved work. Only verified projects will be displayed.", "A growing portfolio of approved work. Only verified projects will be displayed.")}</p>
          </div>
          <div class="hd-filter-list" role="group" aria-label="${tr("Filter projects", "Filter projects")}">
            ${filters().map(([key,label]) => `<button type="button" data-filter="${key}" aria-pressed="${key===activeFilter}">${label}</button>`).join("")}
          </div>
          ${visible.length ? `<div class="hd-project-grid">${visible.map(project => `
            <article class="hd-project-card">
              ${(project.images||[]).map(image => `<img src="${escapeHtml(image)}" alt="${escapeHtml(project.title?.[isNL()?1:0]||"Project image")}" loading="lazy">`).join("")}
              <div><span>${escapeHtml(project.countryLabel||"")}</span><h3>${escapeHtml(project.title?.[isNL()?1:0]||"")}</h3><p>${escapeHtml(project.text?.[isNL()?1:0]||"")}</p></div>
            </article>`).join("")}</div>` : `<div class="hd-empty-state"><span class="hd-empty-icon" aria-hidden="true">+</span><h3>${tr("Project portfolio in preparation", "Project portfolio in preparation")}</h3><p>${tr("Approved project photography and descriptions will appear here once supplied by the company. Stock photography is not presented as completed company work.", "Approved project photography and descriptions will appear here once supplied by the company. Stock photography is not presented as completed company work.")}</p></div>`}
        </div>
      </section>

      <section class="hd-reviews" id="reviews" aria-labelledby="reviews-title">
        <div class="container hd-reviews-inner">
          <div><span class="section-label">${tr("CLIENT FEEDBACK", "CLIENT FEEDBACK")}</span><h2 class="section-title" id="reviews-title">${tr("What Our Clients Say", "What Our Clients Say")}</h2><p class="section-desc">${tr("Customer feedback matters. We will publish reviews only when the original source and permission to display them have been confirmed.", "Customer feedback matters. We will publish reviews only when the original source and permission to display them have been confirmed.")}</p></div>
          <div class="hd-empty-review"><span aria-hidden="true">"</span><strong>${tr("Reviews coming soon", "Reviews coming soon")}</strong><p>${tr("No verified public reviews have been added yet.", "No verified public reviews have been added yet.")}</p></div>
        </div>
      </section>

      <section class="hd-why" id="why-us" aria-labelledby="why-title">
        <div class="container">
          <div class="hd-section-head"><span class="section-label">${tr("THE HOLLAND DIENSTEN APPROACH", "THE HOLLAND DIENSTEN APPROACH")}</span><h2 class="section-title" id="why-title">${tr("Why Choose Holland Diensten?", "Why Choose Holland Diensten?")}</h2></div>
          <div class="hd-benefit-grid">
            ${[
              [tr("01", "01"),tr("Multiple service categories", "Multiple service categories"),tr("A range of property and business support services in one place.", "A range of property and business support services in one place.")],
              [tr("02", "02"),tr("Residential & commercial", "Residential & commercial"),tr("Support for both home and business requirements.", "Support for both home and business requirements.")],
              [tr("03", "03"),tr("Practical solutions", "Practical solutions"),tr("A straightforward approach focused on understanding the requirement.", "A straightforward approach focused on understanding the requirement.")],
              [tr("04", "04"),tr("Clear communication", "Clear communication"),tr("A clear enquiry process to discuss scope and expectations.", "A clear enquiry process to discuss scope and expectations.")],
              [tr("05", "05"),tr("International perspective", "International perspective"),tr("A Netherlands business focus informed by previous international experience.", "A Netherlands business focus informed by previous international experience.")]
            ].map(([num,title,desc])=>`<article class="hd-benefit"><span>${num}</span><div><h3>${title}</h3><p>${desc}</p></div></article>`).join("")}
          </div>
        </div>
      </section>

      <section class="hd-process" id="how-it-works" aria-labelledby="process-title">
        <div class="container">
          <div class="hd-section-head"><span class="section-label">${tr("A SIMPLE PROCESS", "A SIMPLE PROCESS")}</span><h2 class="section-title" id="process-title">${tr("From Enquiry to a Clear Plan", "From Enquiry to a Clear Plan")}</h2></div>
          <ol class="hd-process-grid">
            ${[
              [tr("01", "01"),tr("Choose your service", "Choose your service"),tr("Select the service that best matches your requirement.", "Select the service that best matches your requirement.")],
              [tr("02", "02"),tr("Tell us what you need", "Tell us what you need"),tr("Share the location, scope and relevant details.", "Share the location, scope and relevant details.")],
              [tr("03", "03"),tr("Submit your enquiry", "Submit your enquiry"),tr("Send your request through the enquiry form.", "Send your request through the enquiry form.")],
              [tr("04", "04"),tr("Discuss the details", "Discuss the details"),tr("The next steps can be discussed based on your requirements.", "The next steps can be discussed based on your requirements.")]
            ].map(([num,title,desc])=>`<li><span>${num}</span><h3>${title}</h3><p>${desc}</p></li>`).join("")}
          </ol>
        </div>
      </section>

      <section class="hd-partnership" id="partner" aria-labelledby="partner-title">
        <div class="container hd-partnership-grid">
          <div><span class="section-label">${tr("WORK WITH US", "WORK WITH US")}</span><h2 class="section-title" id="partner-title">${tr("Let's Build Something Together", "Let's Build Something Together")}</h2><p>${tr("We welcome enquiries from property managers, commercial property owners, logistics companies, contractors, suppliers and potential international partners.", "We welcome enquiries from property managers, commercial property owners, logistics companies, contractors, suppliers and potential international partners.")}</p><a class="hd-text-link" href="#contact">${tr("Discuss a requirement", "Discuss a requirement")} <span aria-hidden="true">↗</span></a></div>
          <form class="hd-partner-form" id="hdPartnerForm">
            <h3>${tr("Partnership enquiry", "Partnership enquiry")}</h3>
            <div class="hd-form-grid">
              <label>${tr("Name", "Name")}<input name="name" required maxlength="120" autocomplete="name"></label>
              <label>${tr("Company", "Company")}<input name="company" required maxlength="160" autocomplete="organization"></label>
              <label>${tr("Business email", "Business email")}<input name="email" type="email" required maxlength="200" autocomplete="email"></label>
              <label>${tr("Country", "Country")}<input name="country" required maxlength="80" autocomplete="country-name"></label>
              <label class="hd-full">${tr("Partnership type", "Partnership type")}<select name="type" required><option value="">${tr("Select an option", "Select an option")}</option><option>Property management</option><option>Logistics</option><option>Contracting</option><option>Supplier</option><option>Business partnership</option><option>Other</option></select></label>
              <label class="hd-full">${tr("Message", "Message")}<textarea name="message" rows="4" required maxlength="2000"></textarea></label>
            </div>
            <label class="hd-consent"><input type="checkbox" name="consent" value="yes" required><span>${tr("I agree to be contacted about this enquiry and acknowledge the Privacy Policy.", "I agree to be contacted about this enquiry and acknowledge the Privacy Policy.")}</span></label>
            <input name="website" class="hd-honeypot" tabindex="-1" autocomplete="off" aria-hidden="true">
            <button type="submit">${tr("Send partnership enquiry", "Send partnership enquiry")} <span aria-hidden="true">→</span></button>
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
      button.textContent = tr("Sending...", "Sending...");
      try {
        const data = Object.fromEntries(new FormData(form).entries());
        const res = await fetch("/api/partnerships", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
        const result = await res.json();
        if (!res.ok) throw new Error(result.error || "Failed");
        status.textContent = tr("Enquiry sent.", "Enquiry sent.");
        form.reset();
      } catch (err) {
        status.textContent = tr("Something went wrong.", "Something went wrong.");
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
      ["#presence",tr("Global Presence", "Global Presence")],
      ["#projects",tr("Projects", "Projects")],
      ["#reviews",tr("Reviews", "Reviews")],
      ["#partner",tr("Partnerships", "Partnerships")]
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