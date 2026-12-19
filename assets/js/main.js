(() => {
  const scriptUrl = document.currentScript.src;
  const siteRoot = new URL("../../", scriptUrl);

  async function loadPartial(name, target) {
    const response = await fetch(new URL(`partials/${name}.html`, siteRoot));
    if (!response.ok) {
      throw new Error(`Could not load ${name} partial: ${response.status}`);
    }

    target.innerHTML = await response.text();
    target.querySelectorAll("[data-site-image]").forEach((image) => {
      image.src = new URL(image.dataset.siteImage, siteRoot).href;
    });
    target.querySelectorAll("[data-href]").forEach((link) => {
      link.href = new URL(link.dataset.href, siteRoot).href;
      if (new URL(link.href).pathname === window.location.pathname) {
        link.setAttribute("aria-current", "page");
      }
    });

    if (name === "nav") {
      const toggle = target.querySelector(".nav-toggle");
      const navigation = target.querySelector(".primary-nav");
      toggle.addEventListener("click", () => {
        const expanded = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", String(!expanded));
        navigation.classList.toggle("is-open", !expanded);
      });
    }
  }

  const navTarget = document.querySelector("[data-include='nav']");
  const footerTarget = document.querySelector("[data-include='footer']");
  const tasks = [];
  if (navTarget) tasks.push(loadPartial("nav", navTarget));
  if (footerTarget) tasks.push(loadPartial("footer", footerTarget));
  Promise.all(tasks).catch((error) => console.error(error));

  const search = document.querySelector("[data-subject-search]");
  if (search) {
    const rows = [...document.querySelectorAll(".row-card")];
    const status = document.querySelector("[data-search-status]");
    search.addEventListener("input", () => {
      const query = search.value.trim().toLocaleLowerCase();
      let visible = 0;
      rows.forEach((row) => {
        const matches = row.textContent.toLocaleLowerCase().includes(query);
        row.hidden = !matches;
        if (matches) visible += 1;
      });
      document.querySelectorAll(".panel").forEach((panel) => {
        panel.hidden = !panel.querySelector(".row-card:not([hidden])");
      });
      document.querySelectorAll(".year-heading").forEach((heading) => {
        let next = heading.nextElementSibling;
        let hasVisiblePanel = false;
        while (next && !next.classList.contains("year-heading")) {
          if (next.matches(".panel:not([hidden])")) hasVisiblePanel = true;
          next = next.nextElementSibling;
        }
        heading.hidden = !hasVisiblePanel;
      });
      status.textContent = query
        ? `${visible} ${visible === 1 ? "subject" : "subjects"} found.`
        : `${visible} subjects listed.`;
    });
  }

  const form = document.querySelector("[data-contact-form]");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const subject = `PDF All in One message from ${data.get("name")}`;
      const body = [
        `Name: ${data.get("name")}`,
        `Email: ${data.get("email")}`,
        "",
        data.get("message"),
      ].join("\n");
      const mailto = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      document.querySelector("[data-form-status]").textContent =
        "Opening your email app. Review and send the message there.";
      window.location.href = mailto;
    });
  }
})();
