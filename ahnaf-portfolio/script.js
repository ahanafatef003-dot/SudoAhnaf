(() => {
  const data = window.PORTFOLIO;
  if (!data || !data.profile) return;

  const profile = data.profile;
  const text = (selector, value) => {
    const element = document.querySelector(selector);
    if (element && value !== undefined && value !== null) element.textContent = value;
  };

  document.querySelectorAll("[data-name]").forEach((element) => {
    element.textContent = profile.name || "Your name";
  });
  document.querySelectorAll("[data-location]").forEach((element) => {
    element.textContent = profile.location || "Your location";
  });

  text("[data-role]", profile.role);
  text("[data-hero-line1]", profile.heroLine1);
  text("[data-hero-line2]", profile.heroLine2);
  text("[data-hero-intro]", profile.heroIntro);
  text("[data-about-copy]", profile.about);
  text(".about-signoff", profile.aboutSignoff);
  text("[data-contact-copy]", profile.contact);
  text("[data-year]", String(new Date().getFullYear()));

  const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  const safeUrl = (value) => {
    if (!value || typeof value !== "string") return "";
    const trimmed = value.trim();
    if (/^(https?:\/\/|mailto:|\/|\.\/|\.\.\/|#)/i.test(trimmed)) return trimmed;
    return "";
  };

  const projectVisuals = {
    velmora: `
      <div class="visual visual-velmora" aria-hidden="true">
        <div class="browser-top"><span class="browser-dots"><i></i><i></i><i></i></span><span>VELMORA / STUDIO</span><span>↗</span></div>
        <div class="velmora-screen">
          <div class="visual-overline">A BETTER WAY TO SELL ONLINE</div>
          <div class="velmora-headline">YOUR NEXT<br><em>DROP</em> STARTS HERE.</div>
          <div class="velmora-bottom"><span>STREETWEAR / GOODS / JERSEYS</span><span>VIEW COLLECTION ↗</span></div>
          <div class="velmora-blocks"><i></i><i></i><i></i></div>
        </div>
      </div>`,
    openmark: `
      <div class="visual visual-openmark" aria-hidden="true">
        <div class="openmark-top"><span>OPENMARK</span><span>LABELS / 001—</span></div>
        <div class="openmark-title">Find your<br><em>next local label.</em></div>
        <div class="label-list"><div><b>01</b><span>LOCAL LABEL 01</span><i>APPAREL</i></div><div><b>02</b><span>LOCAL LABEL 02</span><i>STREETWEAR</i></div><div><b>03</b><span>LOCAL LABEL 03</span><i>ACCESSORIES</i></div></div>
        <div class="openmark-foot"><span>INDEPENDENT LABELS</span><span>DISCOVER ↗</span></div>
      </div>`,
    loyalty: `
      <div class="visual visual-loyalty" aria-hidden="true">
        <div class="loyalty-top"><span>REPEAT CUSTOMER</span><span>DEMO / 001</span></div>
        <div class="loyalty-card">
          <div class="loyalty-card-head"><span>VISIT CARD</span><span>SHOP / CAFE</span></div>
          <div class="loyalty-steps"><i>01</i><i>02</i><i>03</i><i>04</i><i>05</i><i>06</i></div>
          <div class="loyalty-bottom"><strong>SCAN. COLLECT. RETURN.</strong><span>QR LOYALTY FLOW</span></div>
        </div>
        <div class="loyalty-caption">NO POS MACHINE REQUIRED <span>↗</span></div>
      </div>`,
    avatar: `
      <div class="visual visual-avatar" aria-hidden="true">
        <div class="phone-frame">
          <div class="phone-status"><span>09:41</span><span>•••</span></div>
          <div class="phone-home"><div class="phone-date">YOUR SHORTCUTS</div><div class="phone-time">Make room<br>for the useful.</div><div class="phone-apps"><i></i><i></i><i></i><i></i></div></div>
          <div class="avatar-bubble"><span>A</span><b>+</b></div>
          <div class="phone-dock"><i></i><i></i><i></i></div>
        </div>
        <div class="avatar-note"><span>ANDROID OVERLAY</span><b>↗</b></div>
      </div>`
  };

  const projectList = document.querySelector("[data-project-list]");
  if (projectList) {
    projectList.innerHTML = (data.projects || []).map((project) => {
      const visual = projectVisuals[project.visual] || "";
      const tags = (project.tech || []).map((tag) => `<span>${escapeHTML(tag)}</span>`).join("");
      const url = safeUrl(project.url);
      const link = url
        ? `<a class="project-link" href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">View project <span aria-hidden="true">↗</span></a>`
        : "";
      return `
        <article class="project-row">
          <div class="project-number">${escapeHTML(project.number || "")}</div>
          <div class="project-details">
            <div class="project-meta"><span>${escapeHTML(project.category || "PROJECT")}</span><span class="project-stage">${escapeHTML(project.stage || "")}</span></div>
            <h3>${escapeHTML(project.name || "Untitled project")}</h3>
            <p class="project-description">${escapeHTML(project.description || "")}</p>
            <p class="project-role">${escapeHTML(project.role || "")}</p>
            <div class="project-bottom"><div class="tech-list">${tags}</div>${link}</div>
          </div>
          <div class="project-art">${visual}</div>
        </article>`;
    }).join("");
  }

  const emailLink = document.querySelector("[data-email-link]");
  const pending = document.querySelector("[data-contact-pending]");
  if (profile.email && emailLink) {
    emailLink.href = `mailto:${profile.email}`;
    emailLink.hidden = false;
    text("[data-email-label]", profile.email);
    if (pending) pending.hidden = true;
  }

  const socials = document.querySelector("[data-social-links]");
  if (socials) {
    const socialItems = [
      ["GitHub", profile.github],
      ["LinkedIn", profile.linkedin],
      ["Resume", profile.resume]
    ].filter(([, url]) => safeUrl(url));
    socials.innerHTML = socialItems.map(([label, url]) =>
      `<a href="${escapeHTML(safeUrl(url))}" target="_blank" rel="noopener noreferrer">${label} <span aria-hidden="true">↗</span></a>`
    ).join("");
    if (socialItems.length && pending) pending.hidden = true;
  }

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");
  if (menuButton && nav) {
    const closeMenu = () => {
      menuButton.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    };
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      nav.classList.toggle("is-open", !isOpen);
    });
    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
  }

  const navLinks = [...document.querySelectorAll('.primary-nav a[href^="#"]')];
  const sections = navLinks.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const active = link.getAttribute("href") === `#${entry.target.id}`;
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach((section) => observer.observe(section));
  }
})();
