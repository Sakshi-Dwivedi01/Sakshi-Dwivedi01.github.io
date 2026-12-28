const PROJECT_DETAILS = {
  attrition: {
    badge: "Machine Learning & Flask",
    title: "Employee Attrition Prediction System",
    summary:
      "An end-to-end Machine Learning solution designed to predict whether an employee is likely to leave an organization based on HR attributes, helping teams make proactive retention decisions.",
    bullets: [
      "Implemented Logistic Regression for binary attrition classification on employee HR data.",
      "Executed data preprocessing, categorical feature encoding, feature scaling, and model evaluation.",
      "Selected the best-performing model and deployed it through an interactive Flask-based web application.",
    ],
    tech: ["Python", "Scikit-learn", "TensorFlow", "Flask", "Pandas"],
  },
  food: {
    badge: "Java Full Stack",
    title: "Food Ordering Website",
    summary:
      "A responsive full-stack online food ordering application featuring an intuitive customer storefront backed by Java Spring Boot order-processing services.",
    bullets: [
      "Built responsive web pages for Home, Menu, Cart, and Checkout flows using HTML, CSS, and JavaScript.",
      "Implemented interactive client-side cart state updates and form validation in JavaScript.",
      "Integrated the frontend storefront with a Java Spring Boot backend for end-to-end order processing.",
    ],
    tech: ["HTML", "CSS", "JavaScript", "Java Spring Boot"],
  },
  quiz: {
    badge: "Core Java & OOP",
    title: "Java Quiz Game",
    summary:
      "A structured console-based quiz application written in Core Java that demonstrates Object-Oriented Programming and practical use of the Java Collections Framework.",
    bullets: [
      "Designed modular quiz entities and question banks applying OOP principles.",
      "Leveraged the Java Collections Framework to manage questions, options, and user responses.",
      "Implemented multiple-choice question delivery and automated score calculation.",
    ],
    tech: ["Core Java", "Collections Framework", "OOP"],
  },
};

// Footer year
const yearEl = document.getElementById("currentYear");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Theme toggle with localStorage persistence
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "light" || savedTheme === "dark") {
  root.setAttribute("data-theme", savedTheme);
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
  });
}

// Mobile nav toggle
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Project category filtering
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterButtons.forEach((b) => {
      const isSelected = b === btn;
      b.classList.toggle("active", isSelected);
      b.setAttribute("aria-selected", String(isSelected));
    });

    projectCards.forEach((card) => {
      const matches = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !matches);
    });
  });
});

// Project detail modal
const modal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
const modalBadge = document.getElementById("modalBadge");
const modalTitle = document.getElementById("modalTitle");
const modalSummary = document.getElementById("modalSummary");
const modalBullets = document.getElementById("modalBullets");
const modalTech = document.getElementById("modalTech");

function openProjectModal(key) {
  const data = PROJECT_DETAILS[key];
  if (!data || !modal) return;

  modalBadge.textContent = data.badge;
  modalTitle.textContent = data.title;
  modalSummary.textContent = data.summary;

  modalBullets.innerHTML = "";
  data.bullets.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    modalBullets.appendChild(li);
  });

  modalTech.innerHTML = "";
  data.tech.forEach((item) => {
    const span = document.createElement("span");
    span.textContent = item;
    modalTech.appendChild(span);
  });

  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeProjectModal() {
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = "";
}

document.querySelectorAll(".project-detail-btn").forEach((btn) => {
  btn.addEventListener("click", () => openProjectModal(btn.dataset.project));
});

if (modalClose) {
  modalClose.addEventListener("click", closeProjectModal);
}

if (modal) {
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeProjectModal();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal && !modal.hidden) {
    closeProjectModal();
  }
});

// Copy email button
const copyEmailBtn = document.getElementById("copyEmailBtn");
if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", async () => {
    const email = copyEmailBtn.dataset.copy;
    try {
      await navigator.clipboard.writeText(email);
      copyEmailBtn.textContent = "Copied!";
      setTimeout(() => {
        copyEmailBtn.textContent = "Copy Email";
      }, 2000);
    } catch {
      copyEmailBtn.textContent = email;
    }
  });
}

// Mailto quick form
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("senderName").value.trim();
    const subject = document.getElementById("senderSubject").value.trim();
    const message = document.getElementById("senderMessage").value.trim();

    const body = `Hi Sakshi,\n\n${message}\n\nBest regards,\n${name}`;
    const mailtoUrl = `mailto:dwivedisakshids20@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
  });
}
