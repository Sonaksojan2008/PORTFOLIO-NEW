// Small interactions for the portfolio. No external JavaScript libraries are used.
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-link");
  const themeToggle = document.getElementById("themeToggle");
  const backToTop = document.getElementById("backToTop");
  const progress = document.getElementById("scrollProgress");

  // Mobile navigation opens and closes when the menu button is clicked.
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  });

  // Close the mobile menu after choosing a section.
  navItems.forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Switch between the default dark theme and a light theme.
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
    themeToggle.textContent = document.body.classList.contains("light-mode") ? "☾" : "☼";
  });

  // Typing effect for the short hero description.
  const typedText = document.getElementById("typedText");
  const roles = ["BCA student", "web development learner", "technology enthusiast", "future problem-solver"];
  let roleIndex = 0, letterIndex = 0, deleting = false;
  function typeRole() {
    const current = roles[roleIndex];
    typedText.textContent = current.substring(0, letterIndex);
    if (!deleting && letterIndex < current.length) {
      letterIndex++;
      setTimeout(typeRole, 85);
    } else if (deleting && letterIndex > 0) {
      letterIndex--;
      setTimeout(typeRole, 42);
    } else {
      deleting = !deleting;
      if (!deleting) roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(typeRole, 850);
    }
  }
  typeRole();

  // Reveal sections as they enter the viewport.
  const revealItems = document.querySelectorAll(".section-heading, .about-lead, .about-content, .skill-card, .achievement-card, .project-card, .certificate-card, .timeline-item, .education-item, .contact-form");
  revealItems.forEach(item => item.classList.add("reveal"));
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => revealObserver.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("visible"));
  }

  // Highlight the navigation item for the section currently on screen.
  const sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navItems.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(section => sectionObserver.observe(section));
  }

  // Update the page progress bar and back-to-top button while scrolling.
  window.addEventListener("scroll", () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const percentage = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progress.style.width = `${percentage}%`;
    backToTop.classList.toggle("visible", window.scrollY > 500);
  });
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Certificate preview: displays an image if the provided file exists.
  const modal = document.getElementById("certificateModal");
  const modalPreview = document.getElementById("modalPreview");
  const modalClose = document.getElementById("modalClose");
  document.querySelectorAll(".certificate-button").forEach(button => {
    button.addEventListener("click", () => {
      const imagePath = button.dataset.preview;
      modalPreview.innerHTML = "";
      const image = document.createElement("img");
      image.src = imagePath;
      image.alt = "Certificate preview";
      image.onerror = () => {
        modalPreview.textContent = "Certificate image not found. Add your image at: " + imagePath;
      };
      modalPreview.appendChild(image);
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });
  });
  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }
  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", event => { if (event.target === modal) closeModal(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });

  // Basic front-end validation only. No message is sent to a server.
  const contactForm = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");
  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    const fields = ["name", "email", "subject", "message"].map(id => document.getElementById(id));
    let valid = true;
    fields.forEach(field => {
      const isEmail = field.type === "email";
      const emailLooksValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());
      const fieldIsValid = field.value.trim() !== "" && (!isEmail || emailLooksValid);
      field.classList.toggle("invalid", !fieldIsValid);
      if (!fieldIsValid) valid = false;
    });
    if (valid) {
      feedback.textContent = "All fields look good! This demo does not send messages yet—connect a backend to enable sending.";
      contactForm.reset();
    } else {
      feedback.textContent = "Please complete every field and enter a valid email address.";
    }
  });

  // Keep the footer year current.
  document.getElementById("year").textContent = new Date().getFullYear();

  // Placeholder links should not jump to the top of the page.
  document.querySelectorAll(".placeholder-link").forEach(link => {
    link.addEventListener("click", event => {
      if (link.getAttribute("href") === "#") {
        event.preventDefault();
        alert("Replace this placeholder with your real project, certificate or proof link.");
      }
    });
  });
});
