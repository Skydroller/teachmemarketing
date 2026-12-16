(function () {
  const cfg = window.TMM_CONFIG;
  if (!cfg) return;

  const path = window.location.pathname.replace(/\/$/, "") || "/";

  function formatPrice(amount) {
    return cfg.currency + Number(amount).toLocaleString("en-IN");
  }

  function isActive(href) {
    const clean = href.replace(/\/$/, "") || "/";
    return path === clean || (clean !== "/" && path.startsWith(clean));
  }

  function renderHeader() {
    const el = document.getElementById("site-header");
    if (!el) return;

    el.innerHTML = `
      <header class="site-header">
        <div class="container header-inner">
          <a class="logo" href="/" aria-label="${cfg.brand} home">
            <img src="/images/logo.jpg" alt="${cfg.brand}" />
          </a>
          <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" aria-label="Toggle menu">
            <span></span><span></span><span></span>
          </button>
          <div class="nav-wrap" id="primary-nav">
            <nav class="nav" aria-label="Primary">
              <a href="/" class="${isActive("/") ? "active" : ""}">Home</a>
              <a href="/about-us/" class="${isActive("/about-us") ? "active" : ""}">About Us</a>
              <a href="/courses/" class="${isActive("/courses") ? "active" : ""}">Courses</a>
              <a href="/contact-us/" class="${isActive("/contact-us") ? "active" : ""}">Contact Us</a>
            </nav>
            <div class="nav-actions">
              <a class="btn btn-primary btn-sm" href="/courses/">Explore Courses</a>
            </div>
          </div>
        </div>
      </header>
    `;

    const toggle = el.querySelector(".menu-toggle");
    const wrap = el.querySelector(".nav-wrap");
    toggle?.addEventListener("click", () => {
      const open = wrap.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  function renderFooter() {
    const el = document.getElementById("site-footer");
    if (!el) return;

    el.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-brand">
              <img src="/images/logo.jpg" alt="${cfg.brand}" />
              <p class="tagline">${cfg.tagline}</p>
              <p>Practical online training in Google Ads, Meta Ads and AI-powered Website Development.</p>
            </div>
            <div class="footer-col">
              <h4>Quick Links</h4>
              <a href="/">Home</a>
              <a href="/about-us/">About Us</a>
              <a href="/courses/">Courses</a>
              <a href="/contact-us/">Contact Us</a>
            </div>
            <div class="footer-col">
              <h4>Legal</h4>
              <a href="/terms-and-conditions/">Terms &amp; Conditions</a>
              <a href="/privacy-policy/">Privacy Policy</a>
              <a href="/refund-cancellation-policy/">Refund &amp; Cancellation</a>
              <a href="/delivery-policy/">Course Access &amp; Delivery</a>
              <a href="/payment-information/">Payment Information</a>
            </div>
            <div class="footer-col">
              <h4>Contact</h4>
              <a href="mailto:${cfg.email}">${cfg.email}</a>
              <a href="https://${cfg.website}" rel="noopener">${cfg.website}</a>
            </div>
          </div>
          <div class="footer-bottom">
            <span>© 2026 ${cfg.brand}. All Rights Reserved.</span>
            <span>${cfg.supportHours}</span>
          </div>
        </div>
      </footer>
    `;
  }

  function fillPrices() {
    document.querySelectorAll("[data-course-price]").forEach((node) => {
      const id = node.getAttribute("data-course-price");
      const course = cfg.courses.find((c) => c.id === id);
      if (course) node.textContent = formatPrice(course.price);
    });

    document.querySelectorAll("[data-course-duration]").forEach((node) => {
      const id = node.getAttribute("data-course-duration");
      const course = cfg.courses.find((c) => c.id === id);
      if (course) node.textContent = course.duration;
    });
  }

  function fillCourseSelect() {
    const select = document.querySelector("#course");
    if (!select) return;
    cfg.courses.forEach((course) => {
      const opt = document.createElement("option");
      opt.value = course.name;
      opt.textContent = course.name;
      select.appendChild(opt);
    });
  }

  function revealOnScroll() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("visible"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    items.forEach((el) => io.observe(el));
  }

  function setupContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;

    const message = document.getElementById("form-message");
    const submitBtn = form.querySelector('[type="submit"]');

    function showFieldError(id, text) {
      const input = form.querySelector("#" + id);
      const err = form.querySelector('[data-error-for="' + id + '"]');
      if (input) input.classList.add("invalid");
      if (err) {
        err.textContent = text;
        err.classList.add("show");
      }
    }

    function clearErrors() {
      form.querySelectorAll(".invalid").forEach((el) => el.classList.remove("invalid"));
      form.querySelectorAll(".field-error").forEach((el) => {
        el.classList.remove("show");
        el.textContent = "";
      });
      if (message) {
        message.className = "form-message";
        message.textContent = "";
      }
    }

    function validate() {
      clearErrors();
      let ok = true;
      const name = form.fullName.value.trim();
      const email = form.email.value.trim();
      const mobile = form.mobile.value.trim();
      const course = form.course.value;
      const msg = form.message.value.trim();
      const honeypot = form.company.value;

      if (honeypot) return { ok: false, spam: true };

      if (!name || name.length < 2) {
        showFieldError("fullName", "Please enter your full name.");
        ok = false;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showFieldError("email", "Please enter a valid email address.");
        ok = false;
      }

      if (!/^[6-9]\d{9}$/.test(mobile.replace(/\s+/g, ""))) {
        showFieldError("mobile", "Enter a valid 10-digit Indian mobile number.");
        ok = false;
      }

      if (!course) {
        showFieldError("course", "Please select a course.");
        ok = false;
      }

      if (!msg || msg.length < 10) {
        showFieldError("message", "Please share a short message (at least 10 characters).");
        ok = false;
      }

      return { ok, spam: false };
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const result = validate();
      if (result.spam) return;
      if (!result.ok) {
        if (message) {
          message.textContent = "Please fix the highlighted fields and try again.";
          message.className = "form-message error show";
        }
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = "Sending…";

      try {
        const payload = {
          fullName: form.fullName.value.trim(),
          email: form.email.value.trim(),
          mobile: form.mobile.value.trim().replace(/\s+/g, ""),
          course: form.course.value,
          message: form.message.value.trim(),
          company: form.company.value,
        };

        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const data = await res.json().catch(() => ({}));

        if (!res.ok) {
          throw new Error(
            data.error ||
              "Enquiry could not be delivered. Please email " + cfg.email + " directly."
          );
        }

        form.reset();
        if (message) {
          message.textContent = data.message || "Thank you. Your enquiry has been sent.";
          message.className = "form-message success show";
        }
      } catch (err) {
        if (message) {
          message.textContent =
            err.message ||
            "Enquiry could not be delivered. Please email " + cfg.email + " directly.";
          message.className = "form-message error show";
        }
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Submit Enquiry";
      }
    });
  }

  renderHeader();
  renderFooter();
  fillPrices();
  fillCourseSelect();
  revealOnScroll();
  setupContactForm();
})();
