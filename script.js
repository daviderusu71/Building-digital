const body = document.body;
const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".site-nav");
const navLinks = document.querySelectorAll(".site-nav a");
const themeToggle = document.querySelector(".theme-toggle");
const preloader = document.querySelector(".preloader");
const cursorGlow = document.querySelector(".cursor-glow");
const revealNodes = document.querySelectorAll(".reveal");
const counterNodes = document.querySelectorAll("[data-count]");
const typingNode = document.querySelector(".typing-text");
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const modal = document.querySelector("#project-modal");
const modalImage = document.querySelector("#modal-image");
const modalCategory = document.querySelector("#modal-category");
const modalTitle = document.querySelector("#modal-title");
const modalDescription = document.querySelector("#modal-description");
const modalResults = document.querySelector("#modal-results");
const closeModalButtons = document.querySelectorAll("[data-close-modal]");
const slides = document.querySelectorAll(".slide");
const sliderDots = document.querySelector(".slider-dots");
const prevSlide = document.querySelector(".slider-prev");
const nextSlide = document.querySelector(".slider-next");
const accordions = document.querySelectorAll(".accordion button");
const backToTop = document.querySelector(".back-to-top");
const contactForm = document.querySelector("#contact-form");
const formMessage = document.querySelector("#form-message");
const year = document.querySelector("#year");
const floatingShapes = document.querySelectorAll("[data-depth]");
const tiltCards = document.querySelectorAll(".tilt-card");
const magneticButtons = document.querySelectorAll(".magnetic");

const projectData = {
  aurora: {
    title: "Aurora Capital investor portal",
    category: "Featured / SaaS / UX",
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85",
    description:
      "A secure investor experience with executive dashboards, document rooms, reporting workflows, and a premium visual language that made complex financial data feel calm and credible.",
    results: ["42% faster investor report discovery", "31% lift in qualified demo requests", "Design system adopted across three products"],
  },
  luma: {
    title: "Luma Atelier",
    category: "Web / Brand",
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=85",
    description:
      "A luxury service website combining editorial layouts, subtle motion, case-study storytelling, and a refined inquiry flow for high-ticket design projects.",
    results: ["2.4x increase in consultation bookings", "Sub-1.7s perceived load on key pages", "CMS training completed in one session"],
  },
  atlas: {
    title: "Atlas Metrics",
    category: "SaaS / UX",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85",
    description:
      "A dashboard redesign for enterprise analytics teams, focused on hierarchy, filtering, onboarding, and confident daily decision-making.",
    results: ["18% reduction in support tickets", "New component library with 46 reusable patterns", "Executive reporting workflow cut from 9 clicks to 3"],
  },
  noble: {
    title: "Noble Spaces",
    category: "Web / UX",
    image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=85",
    description:
      "An immersive portfolio for a real-estate advisory firm, built around cinematic imagery, guided browsing, and qualification logic for serious buyers.",
    results: ["37% more qualified inquiries", "Interactive listings experience shipped in 6 weeks", "Full responsive QA across 18 device profiles"],
  },
  mono: {
    title: "Monohaus Launch",
    category: "Brand / Web",
    image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=85",
    description:
      "A launch microsite for a boutique hardware brand with product storytelling, waitlist capture, scroll-triggered motion, and polished launch analytics.",
    results: ["8,200 waitlist signups in launch week", "Featured by three design newsletters", "Clean handoff package for internal marketing team"],
  },
};

const typingWords = ["cinematic", "premium", "fast", "memorable", "profitable"];
let typingIndex = 0;
let charIndex = 0;
let isDeleting = false;
let slideIndex = 0;

if (year) {
  year.textContent = new Date().getFullYear();
}

window.addEventListener("load", () => {
  setTimeout(() => {
    preloader?.classList.add("is-hidden");
  }, 450);
});

const storedTheme = localStorage.getItem("portfolio-theme");
if (storedTheme === "light") {
  body.classList.add("light-theme");
}

themeToggle?.addEventListener("click", () => {
  body.classList.toggle("light-theme");
  localStorage.setItem("portfolio-theme", body.classList.contains("light-theme") ? "light" : "dark");
});

menuToggle?.addEventListener("click", () => {
  const isOpen = header.classList.toggle("nav-open");
  body.classList.toggle("nav-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    header.classList.remove("nav-open");
    body.classList.remove("nav-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

document.addEventListener("mousemove", (event) => {
  if (!cursorGlow) return;
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
});

function typeHeroWord() {
  if (!typingNode) return;
  const word = typingWords[typingIndex];
  typingNode.textContent = word.slice(0, charIndex);

  if (!isDeleting && charIndex < word.length) {
    charIndex += 1;
    setTimeout(typeHeroWord, 85);
    return;
  }

  if (!isDeleting && charIndex === word.length) {
    isDeleting = true;
    setTimeout(typeHeroWord, 1150);
    return;
  }

  if (isDeleting && charIndex > 0) {
    charIndex -= 1;
    setTimeout(typeHeroWord, 45);
    return;
  }

  isDeleting = false;
  typingIndex = (typingIndex + 1) % typingWords.length;
  setTimeout(typeHeroWord, 220);
}

typeHeroWord();

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.16 }
);

revealNodes.forEach((node) => revealObserver.observe(node));

const counterObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const node = entry.target;
      const target = Number(node.dataset.count || "0");
      const start = performance.now();
      const duration = 1300;

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        node.textContent = Math.round(target * eased).toString();
        if (progress < 1) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
      observer.unobserve(node);
    });
  },
  { threshold: 0.65 }
);

counterNodes.forEach((node) => counterObserver.observe(node));

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    projectCards.forEach((card) => {
      const categories = card.dataset.category || "";
      card.classList.toggle("is-hidden", filter !== "all" && !categories.includes(filter));
    });
  });
});

function openProject(projectKey) {
  const project = projectData[projectKey];
  if (!project || !modal) return;
  modalImage.src = project.image;
  modalImage.alt = project.title;
  modalCategory.textContent = project.category;
  modalTitle.textContent = project.title;
  modalDescription.textContent = project.description;
  modalResults.innerHTML = project.results.map((result) => `<li>${result}</li>`).join("");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  body.classList.add("modal-open");
}

document.querySelectorAll("[data-project]").forEach((card) => {
  card.addEventListener("click", () => openProject(card.dataset.project));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProject(card.dataset.project);
    }
  });
});

closeModalButtons.forEach((button) => {
  button.addEventListener("click", () => {
    modal?.classList.remove("open");
    modal?.setAttribute("aria-hidden", "true");
    body.classList.remove("modal-open");
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal?.classList.contains("open")) {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    body.classList.remove("modal-open");
  }
});

function showSlide(index) {
  slideIndex = (index + slides.length) % slides.length;
  slides.forEach((slide, itemIndex) => slide.classList.toggle("active", itemIndex === slideIndex));
  sliderDots?.querySelectorAll("button").forEach((dot, itemIndex) => dot.classList.toggle("active", itemIndex === slideIndex));
}

slides.forEach((_, index) => {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.setAttribute("aria-label", `Show testimonial ${index + 1}`);
  dot.addEventListener("click", () => showSlide(index));
  sliderDots?.appendChild(dot);
});

prevSlide?.addEventListener("click", () => showSlide(slideIndex - 1));
nextSlide?.addEventListener("click", () => showSlide(slideIndex + 1));
showSlide(0);
setInterval(() => showSlide(slideIndex + 1), 6500);

accordions.forEach((button) => {
  button.addEventListener("click", () => {
    const panel = button.nextElementSibling;
    const isOpen = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!isOpen));
    panel?.classList.toggle("open", !isOpen);
  });
});

tiltCards.forEach((card) => {
  card.addEventListener("mousemove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 10;
    const rotateX = ((0.5 - y / rect.height) * 10);
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

magneticButtons.forEach((button) => {
  button.addEventListener("mousemove", (event) => {
    const rect = button.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    button.style.transform = `translate(${x * 0.12}px, ${y * 0.16}px)`;
  });

  button.addEventListener("mouseleave", () => {
    button.style.transform = "";
  });
});

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.textContent = "Project request prepared. Connect EmailJS with your service ID, template ID, and public key to send it live.";
  contactForm.reset();
});

document.querySelector(".newsletter")?.addEventListener("submit", (event) => {
  event.preventDefault();
  event.currentTarget.reset();
});

backToTop?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function handleScroll() {
  const scrollY = window.scrollY;
  header?.classList.toggle("scrolled", scrollY > 18);
  backToTop?.classList.toggle("visible", scrollY > 700);

  floatingShapes.forEach((shape) => {
    const depth = Number(shape.dataset.depth || "0");
    shape.style.transform = `translate3d(0, ${scrollY * depth}px, 0)`;
  });

  const fromTop = scrollY + 140;
  navLinks.forEach((link) => {
    const section = document.querySelector(link.getAttribute("href"));
    if (!section) return;
    const isActive = section.offsetTop <= fromTop && section.offsetTop + section.offsetHeight > fromTop;
    link.classList.toggle("active", isActive);
  });
}

window.addEventListener("scroll", handleScroll, { passive: true });
handleScroll();
