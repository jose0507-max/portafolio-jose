document.addEventListener("DOMContentLoaded", () => {

  // Update footer year
  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Close mobile menu after clicking a navigation link
  const navLinks = document.querySelectorAll(
    ".navbar-nav .nav-link, .nav-contact"
  );

  const navMenu = document.getElementById("mainNav");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navMenu && navMenu.classList.contains("show")) {
        const collapse = bootstrap.Collapse.getOrCreateInstance(navMenu);
        collapse.hide();
      }
    });
  });

  // Reveal elements when they enter the viewport
  const revealElements = document.querySelectorAll(
    ".section-heading, .skill-card, .project-card, .timeline-item, .education-card, .about-copy, .manifesto-quote"
  );

  revealElements.forEach((element) => {
    element.classList.add("reveal");
  });

  const observer = new IntersectionObserver(
    (entries, observerInstance) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observerInstance.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12
    }
  );

  revealElements.forEach((element) => {
    observer.observe(element);
  });

  // Prevent placeholder links from jumping to the top
  const pendingLinks = document.querySelectorAll(".pending-link");

  pendingLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
    });
  });

});