document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".nav-link");
  const notice = document.querySelector(".app-notice");

  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = link.getAttribute("href");

      navLinks.forEach((item) => {
        item.classList.remove("active");
        item.removeAttribute("aria-current");
      });

      link.classList.add("active");
      link.setAttribute("aria-current", "page");

      if (target && target.startsWith("#")) {
        const section = document.querySelector(target);

        if (section) {
          section.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });
        } else if (notice) {
          event.preventDefault();
          notice.textContent =
            "This section is being prepared and will be available in a future Prime Books update.";
          notice.hidden = false;
        }
      }
    });
  });

  const yearElement = document.querySelector("[data-current-year]");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  console.info("Prime Books interface initialized.");
});
