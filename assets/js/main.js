/**
 * PetVet Bauru — Interações, hidratação via SITE_CONFIG e acessibilidade.
 */
(function () {
  "use strict";

  const config = window.SITE_CONFIG || {};
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const ICONS = {
    leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>',
    stethoscope: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    heartPulse: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/></svg>',
    bed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/></svg>',
    microscope: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/></svg>',
    pill: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/></svg>',
    activity: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>',
    arrowRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>',
  };

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function hasValue(val) {
    return typeof val === "string" && val.trim() !== "" && val.trim().toLowerCase() !== "a confirmar";
  }

  function buildWhatsAppUrl(customMessage) {
    const number = (config.contact?.whatsappNumber || "").replace(/\D/g, "");
    if (!number) return "";
    const text = customMessage || config.contact?.whatsappDefaultMessage || "";
    return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
  }

  /* ---------- Toast ---------- */
  let toastTimer = null;
  function showToast(message) {
    let el = document.getElementById("site-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "site-toast";
      el.className = "toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => el.classList.remove("is-visible"), 3200);
  }

  /* ---------- Pending WhatsApp Modal ---------- */
  let lastFocusedEl = null;
  function getOrCreateModal() {
    let backdrop = document.getElementById("whatsapp-modal");
    if (backdrop) return backdrop;

    backdrop = document.createElement("div");
    backdrop.id = "whatsapp-modal";
    backdrop.className = "modal-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-labelledby", "whatsapp-modal-title");
    backdrop.innerHTML = `
      <div class="modal-dialog">
        <span class="status-chip status-chip--pending" style="margin-bottom:0.9rem;">Canal a confirmar</span>
        <h3 id="whatsapp-modal-title">WhatsApp em atualização</h3>
        <p id="whatsapp-modal-desc">
          O número oficial de WhatsApp da PetVet Bauru está marcado como <strong>a confirmar</strong>.
          Assim que for atualizado em <code>assets/js/site-config.js</code>, este botão abrirá a conversa diretamente.
        </p>
        <div class="btn-group">
          <a href="#contato" class="btn btn--primary btn--sm" data-modal-contact>Ir para contato</a>
          <button type="button" class="btn btn--secondary btn--sm" data-modal-close>Fechar</button>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop || e.target.closest("[data-modal-close]")) {
        closeModal();
      } else if (e.target.closest("[data-modal-contact]")) {
        closeModal();
      }
    });

    return backdrop;
  }

  function openPendingWhatsAppModal(serviceLabel) {
    lastFocusedEl = document.activeElement;
    const backdrop = getOrCreateModal();
    const contactLink = backdrop.querySelector("[data-modal-contact]");
    const onSubpage = !document.getElementById("contato");
    if (contactLink) {
      contactLink.setAttribute("href", onSubpage ? "index.html#contato" : "#contato");
    }
    const desc = backdrop.querySelector("#whatsapp-modal-desc");
    if (desc && serviceLabel) {
      desc.innerHTML = `O número oficial de WhatsApp da PetVet Bauru está marcado como <strong>a confirmar</strong>. Enquanto isso, você pode preparar sua solicitação sobre <strong>${escapeHtml(serviceLabel)}</strong> pelo formulário de contato.`;
    }
    backdrop.classList.add("is-open");
    backdrop.querySelector("[data-modal-contact]")?.focus();
  }

  function closeModal() {
    const backdrop = document.getElementById("whatsapp-modal");
    if (!backdrop) return;
    backdrop.classList.remove("is-open");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function handleWhatsAppTrigger(el, event) {
    const message = el.getAttribute("data-wa-message") || "";
    const serviceLabel = el.getAttribute("data-wa-service") || "";
    const url = buildWhatsAppUrl(message);
    if (url) {
      el.setAttribute("href", url);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
      return; // allow normal navigation
    }
    event.preventDefault();
    if (serviceLabel) {
      const subjectSelect = document.getElementById("campo-servico");
      if (subjectSelect) {
        const option = Array.from(subjectSelect.options).find(
          (opt) => opt.value.toLowerCase() === serviceLabel.toLowerCase()
        );
        if (option) subjectSelect.value = option.value;
      }
    }
    openPendingWhatsAppModal(serviceLabel);
  }

  /* ---------- Header Scroll State ---------- */
  function initHeader() {
    const header = document.querySelector(".site-header");
    if (!header) return;
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 18);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Mobile Drawer ---------- */
  function initMobileDrawer() {
    const toggle = document.querySelector("[data-menu-open]");
    const drawer = document.getElementById("mobile-drawer");
    if (!toggle || !drawer) return;

    const closeBtn = drawer.querySelector("[data-menu-close]");
    const backdrop = drawer.querySelector(".mobile-drawer__backdrop");
    const links = drawer.querySelectorAll("a");

    function open() {
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      toggle.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
      closeBtn?.focus();
    }

    function close() {
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      toggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
      toggle.focus();
    }

    toggle.addEventListener("click", open);
    closeBtn?.addEventListener("click", close);
    backdrop?.addEventListener("click", close);
    links.forEach((link) => link.addEventListener("click", () => {
      if (drawer.classList.contains("is-open")) close();
    }));

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (drawer.classList.contains("is-open")) close();
        closeModal();
      }
    });
  }

  /* ---------- Render Dynamic Sections ---------- */
  function renderServices() {
    const container = document.getElementById("services-grid");
    if (!container || !Array.isArray(config.services)) return;

    container.innerHTML = config.services
      .map((service) => {
        const isFeatured = Boolean(service.featured);
        const iconSvg = ICONS[service.icon] || ICONS.leaf;
        const statusClass = service.confirmed ? "status-chip--on-dark" : "status-chip--pending";
        const actionHref = service.href || buildWhatsAppUrl(service.whatsappMessage) || "#contato";
        const isDirectPage = Boolean(service.href);
        const actionLabel = isDirectPage ? "Conhecer a especialidade" : "Consultar disponibilidade";

        if (isFeatured) {
          return `
            <article class="service-card service-card--featured" data-reveal>
              <div class="service-card__body">
                <div class="service-card__top">
                  <span class="service-icon">${iconSvg}</span>
                  <span class="status-chip ${statusClass}">${escapeHtml(service.status)}</span>
                </div>
                <h3 class="service-card__title">${escapeHtml(service.title)}</h3>
                <p class="service-card__desc">${escapeHtml(service.summary)}</p>
                <div class="service-card__footer">
                  <a class="service-action" href="${escapeHtml(actionHref)}">
                    <span>${escapeHtml(actionLabel)}</span>
                    ${ICONS.arrowRight}
                  </a>
                </div>
              </div>
              <div class="service-card__media">
                <img
                  src="assets/images/consulta-shiba.jpg"
                  alt="Profissionais veterinários realizando avaliação atenta em cão na mesa clínica"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </article>
          `;
        }

        return `
          <article class="service-card" data-reveal>
            <div class="service-card__top">
              <span class="service-icon">${iconSvg}</span>
              <span class="service-number">${escapeHtml(service.number)}</span>
            </div>
            <h3 class="service-card__title">${escapeHtml(service.title)}</h3>
            <p class="service-card__desc">${escapeHtml(service.summary)}</p>
            <div class="service-card__footer">
              <span class="status-chip ${statusClass}">${escapeHtml(service.status)}</span>
              <a
                class="service-action"
                href="${escapeHtml(actionHref)}"
                data-wa-trigger
                data-wa-service="${escapeHtml(service.title)}"
                data-wa-message="${escapeHtml(service.whatsappMessage || "")}"
              >
                <span>${escapeHtml(actionLabel)}</span>
                ${ICONS.arrowRight}
              </a>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderTeam() {
    const container = document.getElementById("team-grid");
    if (!container) return;

    const team = Array.isArray(config.team) ? config.team : [];
    if (team.length > 0) {
      container.innerHTML = team
        .map(
          (member) => `
          <article class="team-card team-card--confirmed" data-reveal>
            <div class="team-avatar">
              ${
                member.photo
                  ? `<img src="${escapeHtml(member.photo)}" alt="${escapeHtml(member.name)}" loading="lazy" />`
                  : ICONS.user
              }
            </div>
            <h4 class="team-card__name">${escapeHtml(member.name)}</h4>
            <p class="team-card__role">${escapeHtml(member.role || "Médico(a) veterinário(a)")}</p>
            <p class="team-card__meta">
              ${member.crmv ? `<strong>${escapeHtml(member.crmv)}</strong><br />` : ""}
              ${escapeHtml(member.credentials || "Qualificações a confirmar")}
            </p>
          </article>
        `
        )
        .join("");
      return;
    }

    const slots = [
      {
        label: "Responsável técnico(a)",
        detail: "Nome completo, formação acadêmica e número do CRMV-SP a confirmar.",
      },
      {
        label: "Dermatologia veterinária",
        detail: "Profissional atuante na especialidade e certificações a confirmar.",
      },
      {
        label: "Equipe clínica",
        detail: "Espaço reservado para demais veterinários(as) e funções confirmadas.",
      },
    ];

    container.innerHTML = slots
      .map(
        (slot) => `
        <article class="team-card" data-reveal>
          <div class="team-avatar">${ICONS.user}</div>
          <span class="status-chip status-chip--pending" style="align-self:flex-start;">A confirmar</span>
          <h4 class="team-card__name">${escapeHtml(slot.label)}</h4>
          <p class="team-card__meta">${escapeHtml(slot.detail)}</p>
        </article>
      `
      )
      .join("");
  }

  function renderDifferentials() {
    const container = document.getElementById("diff-list");
    if (!container || !Array.isArray(config.differentials)) return;

    container.innerHTML = config.differentials
      .map((item, idx) => {
        const isConfirmed = item.status && item.status.toLowerCase() !== "a confirmar";
        const chipClass = isConfirmed ? "status-chip--featured" : "status-chip--pending";
        return `
          <div class="diff-row" data-reveal>
            <span class="diff-row__num">0${idx + 1}</span>
            <h3 class="diff-row__title">${escapeHtml(item.title)}</h3>
            <p class="diff-row__desc">${escapeHtml(item.description)}</p>
            <span class="status-chip ${chipClass}">${escapeHtml(item.status)}</span>
          </div>
        `;
      })
      .join("");
  }

  function renderReviews() {
    const container = document.getElementById("reviews-container");
    if (!container) return;

    const reviews = Array.isArray(config.reviews) ? config.reviews : [];
    if (reviews.length > 0) {
      container.innerHTML = `
        <div class="reviews-grid">
          ${reviews
            .map((r) => {
              const starsCount = Math.min(5, Math.max(1, Number(r.rating) || 5));
              return `
                <article class="review-card" data-reveal>
                  <div class="review-stars" aria-label="${starsCount} de 5 estrelas">${"★".repeat(starsCount)}${"☆".repeat(5 - starsCount)}</div>
                  <p class="review-text">“${escapeHtml(r.text)}”</p>
                  <div>
                    <div class="review-author">${escapeHtml(r.author)}</div>
                    <div class="review-source">${escapeHtml(r.source || "Avaliação verificada")}${r.date ? ` · ${escapeHtml(r.date)}` : ""}</div>
                  </div>
                </article>
              `;
            })
            .join("")}
        </div>
      `;
      return;
    }

    const googleBtn = hasValue(config.googleReviewsUrl)
      ? `<a href="${escapeHtml(config.googleReviewsUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary btn--sm">Ver perfil no Google</a>`
      : `<span class="status-chip status-chip--pending">Avaliações reais a confirmar</span>`;

    container.innerHTML = `
      <div class="reviews-empty" data-reveal>
        <div>
          <span class="reviews-empty__icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          </span>
          <h3 class="display-md" style="margin-bottom:0.75rem;">Espaço preparado para avaliações <em>verdadeiras</em></h3>
          <p class="lead" style="font-size:0.97rem;margin-bottom:1.4rem;">
            Por respeito à transparência, não publicamos depoimentos fictícios, nomes ou notas inventadas.
            Assim que a clínica validar e autorizar avaliações reais (por exemplo, do Google), elas aparecerão automaticamente aqui.
          </p>
          ${googleBtn}
        </div>
        <div class="reviews-empty__slots" aria-hidden="true">
          <div class="review-slot"><span>Depoimento real #01</span><span class="pending-text">A confirmar</span></div>
          <div class="review-slot"><span>Depoimento real #02</span><span class="pending-text">A confirmar</span></div>
          <div class="review-slot"><span>Depoimento real #03</span><span class="pending-text">A confirmar</span></div>
        </div>
      </div>
    `;
  }

  function hydrateContactInfo() {
    const contact = config.contact || {};
    const address = config.address || {};

    // Text bindings
    const bindings = {
      whatsappDisplay: contact.whatsappDisplay || "A confirmar",
      phoneDisplay: contact.phoneDisplay || "A confirmar",
      emailDisplay: contact.emailDisplay || "A confirmar",
      instagramDisplay: contact.instagramDisplay || "A confirmar",
      foundedDisplay: config.about?.founded || "A confirmar",
    };

    document.querySelectorAll("[data-bind]").forEach((el) => {
      const key = el.getAttribute("data-bind");
      if (!(key in bindings)) return;
      const val = bindings[key];
      el.textContent = val;
      el.classList.toggle("is-pending", !hasValue(val));
    });

    // Full address display
    const addrEl = document.getElementById("address-display");
    if (addrEl) {
      const parts = [address.street, address.neighborhood, address.cityState, address.cep].filter(Boolean);
      const anyConfirmed = hasValue(address.street) || hasValue(address.neighborhood);
      addrEl.textContent = anyConfirmed
        ? parts.join(" · ")
        : "Endereço completo a confirmar — Bauru, SP";
      addrEl.classList.toggle("is-pending", !anyConfirmed);
    }

    // Dynamic phone / email / instagram action links
    const phoneLink = document.getElementById("phone-link");
    if (phoneLink) {
      if (hasValue(contact.phoneHref)) {
        phoneLink.href = `tel:${contact.phoneHref.replace(/\s+/g, "")}`;
        phoneLink.textContent = "Ligar agora";
        phoneLink.hidden = false;
      } else {
        phoneLink.hidden = true;
      }
    }

    const emailLink = document.getElementById("email-link");
    if (emailLink) {
      if (hasValue(contact.email)) {
        emailLink.href = `mailto:${contact.email}`;
        emailLink.textContent = "Enviar e-mail";
        emailLink.hidden = false;
      } else {
        emailLink.hidden = true;
      }
    }

    const instagramLink = document.getElementById("instagram-link");
    if (instagramLink) {
      if (hasValue(contact.instagramUrl)) {
        instagramLink.href = contact.instagramUrl;
        instagramLink.target = "_blank";
        instagramLink.rel = "noopener noreferrer";
        instagramLink.textContent = "Abrir Instagram";
        instagramLink.hidden = false;
      } else {
        instagramLink.hidden = true;
      }
    }

    // Opening hours
    const hoursContainer = document.getElementById("hours-list");
    if (hoursContainer && Array.isArray(config.hours)) {
      hoursContainer.innerHTML = config.hours
        .map((row) => {
          const confirmed = hasValue(row.value);
          return `
            <div class="hours-row">
              <span>${escapeHtml(row.label)}</span>
              <span class="${confirmed ? "is-confirmed" : ""}">${escapeHtml(row.value)}</span>
            </div>
          `;
        })
        .join("");
    }

    // Google Maps embed or clean placeholder
    const mapFrame = document.getElementById("map-frame");
    if (mapFrame) {
      if (hasValue(address.mapsEmbedUrl)) {
        mapFrame.innerHTML = `
          <iframe
            src="${escapeHtml(address.mapsEmbedUrl)}"
            title="Localização da PetVet Bauru no Google Maps"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            allowfullscreen
          ></iframe>
        `;
      } else {
        const directionsBtn = hasValue(address.mapsDirectionsUrl)
          ? `<a href="${escapeHtml(address.mapsDirectionsUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary btn--sm" style="margin-top:0.9rem;">Abrir no Google Maps</a>`
          : "";
        mapFrame.innerHTML = `
          <div class="map-placeholder">
            <span class="map-placeholder__icon" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
            </span>
            <p class="map-placeholder__title">Mapa do Google Maps · A confirmar</p>
            <p class="map-placeholder__desc">
              Assim que o endereço oficial e o link de incorporação forem confirmados em <code>site-config.js</code>,
              o mapa interativo de Bauru será exibido aqui.
            </p>
            ${directionsBtn}
          </div>
        `;
      }
    }

    // Wire WhatsApp triggers globally
    document.querySelectorAll("[data-wa-trigger]").forEach((el) => {
      el.addEventListener("click", (e) => handleWhatsAppTrigger(el, e));
      const waUrl = buildWhatsAppUrl(el.getAttribute("data-wa-message") || "");
      if (waUrl && el.tagName === "A") {
        el.setAttribute("href", waUrl);
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
      }
    });
  }

  /* ---------- Contact Form Validation & Handoff ---------- */
  function initContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;

    const resultBox = document.getElementById("form-result");
    const fields = {
      nome: form.querySelector("#campo-nome"),
      telefone: form.querySelector("#campo-telefone"),
      pet: form.querySelector("#campo-pet"),
      servico: form.querySelector("#campo-servico"),
      mensagem: form.querySelector("#campo-mensagem"),
    };

    function setError(input, msg) {
      if (!input) return;
      const errEl = form.querySelector(`[data-error-for="${input.id}"]`);
      input.classList.toggle("is-invalid", Boolean(msg));
      input.setAttribute("aria-invalid", msg ? "true" : "false");
      if (errEl) errEl.textContent = msg || "";
    }

    function validate() {
      let valid = true;
      const nomeVal = fields.nome?.value.trim() || "";
      const telVal = fields.telefone?.value.replace(/\D/g, "") || "";
      const msgVal = fields.mensagem?.value.trim() || "";

      if (nomeVal.length < 2) {
        setError(fields.nome, "Informe seu nome completo.");
        valid = false;
      } else {
        setError(fields.nome, "");
      }

      if (telVal.length < 10) {
        setError(fields.telefone, "Informe um telefone ou WhatsApp com DDD.");
        valid = false;
      } else {
        setError(fields.telefone, "");
      }

      if (msgVal.length < 10) {
        setError(fields.mensagem, "Escreva uma breve mensagem (mínimo de 10 caracteres).");
        valid = false;
      } else {
        setError(fields.mensagem, "");
      }

      return valid;
    }

    Object.values(fields).forEach((input) => {
      input?.addEventListener("input", () => setError(input, ""));
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validate()) return;

      const draft = [
        `Olá, PetVet Bauru!`,
        `Nome do tutor: ${fields.nome.value.trim()}`,
        `Telefone/WhatsApp: ${fields.telefone.value.trim()}`,
        fields.pet?.value.trim() ? `Pet / espécie: ${fields.pet.value.trim()}` : null,
        `Assunto: ${fields.servico?.value || "Informações gerais"}`,
        `Mensagem: ${fields.mensagem.value.trim()}`,
      ]
        .filter(Boolean)
        .join("\n");

      const waUrl = buildWhatsAppUrl(draft);
      resultBox.hidden = false;

      if (waUrl) {
        resultBox.innerHTML = `
          <strong>Mensagem preparada com sucesso.</strong><br />
          Clique abaixo para concluir o envio diretamente pelo WhatsApp oficial da clínica.
          <div class="form-result__actions">
            <a href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">Abrir no WhatsApp</a>
            <button type="button" class="btn btn--secondary btn--sm" data-copy-draft>Copiar mensagem</button>
          </div>
        `;
      } else {
        resultBox.innerHTML = `
          <strong>Pré-mensagem organizada com sucesso.</strong><br />
          O número oficial de WhatsApp e o e-mail da clínica ainda constam como <em>a confirmar</em>,
          por isso nenhum envio automático foi realizado. Copie o texto abaixo para encaminhar assim que o canal for confirmado.
          <pre style="white-space:pre-wrap;font-family:inherit;font-size:0.86rem;background:#ffffff;border:1px solid #d1ddd5;border-radius:10px;padding:0.85rem 1rem;margin:0.85rem 0 0;color:#17221d;">${escapeHtml(draft)}</pre>
          <div class="form-result__actions">
            <button type="button" class="btn btn--primary btn--sm" data-copy-draft>Copiar mensagem</button>
          </div>
        `;
      }

      resultBox.querySelector("[data-copy-draft]")?.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(draft);
          showToast("Mensagem copiada para a área de transferência.");
        } catch {
          showToast("Não foi possível copiar automaticamente.");
        }
      });

      resultBox.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "nearest" });
    });
  }

  /* ---------- Scroll Reveal ---------- */
  function initReveal() {
    const elements = document.querySelectorAll("[data-reveal]");
    if (!elements.length) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* ---------- Year ---------- */
  function setCurrentYear() {
    document.querySelectorAll("[data-current-year]").forEach((el) => {
      el.textContent = String(new Date().getFullYear());
    });
  }

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    renderServices();
    renderTeam();
    renderDifferentials();
    renderReviews();
    hydrateContactInfo();
    initHeader();
    initMobileDrawer();
    initContactForm();
    setCurrentYear();
    initReveal();
  });
})();
