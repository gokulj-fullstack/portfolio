// Sticky Header
window.addEventListener("scroll", function () {
  const header = document.querySelector("header");
  if (header) {
    header.classList.toggle("sticky", window.scrollY > 0);
  }
});

// Portfolio Modal
const portfolioModals = document.querySelectorAll(".portfolio-model");
const imgCards = document.querySelectorAll(".img-card");
const portfolioCloseBtns = document.querySelectorAll(".portfolio-close-btn");

const openModal = function (modalClick) {
  if (portfolioModals[modalClick]) {
    portfolioModals[modalClick].classList.add("active");
    document.body.classList.add("modal-open");
    const content = portfolioModals[modalClick].querySelector(".portfolio-model-content");
    if (content) {
      content.scrollTop = 0;
    }
  }
};

const closeModal = function () {
  portfolioModals.forEach((modal) => {
    modal.classList.remove("active");
  });
  document.body.classList.remove("modal-open");
};

imgCards.forEach((imgCard, i) => {
  imgCard.addEventListener("click", () => {
    openModal(i);
  });
});

portfolioCloseBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    closeModal();
  });
});

portfolioModals.forEach((modal) => {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });
});

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
  }
});

// Dark / Light Theme
const themeBtn = document.querySelector(".theme-btn");

const getCurrentTheme = () =>
  document.body.classList.contains("dark-theme") ? "dark" : "light";

const getCurrentIcon = () =>
  themeBtn && themeBtn.classList.contains("sun") ? "sun" : "moon";

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
    themeBtn.classList.toggle("sun");

    localStorage.setItem("saved-theme", getCurrentTheme());
    localStorage.setItem("saved-icon", getCurrentIcon());
  });

  const savedTheme = localStorage.getItem("saved-theme");
  const savedIcon = localStorage.getItem("saved-icon");

  if (savedTheme) {
    document.body.classList[savedTheme === "dark" ? "add" : "remove"](
      "dark-theme"
    );
    themeBtn.classList[savedIcon === "sun" ? "add" : "remove"]("sun");
  }
}

// Scroll To Top Button
const scrollTopBtn = document.querySelector(".scrollToTop-btn");

window.addEventListener("scroll", function () {
  if (scrollTopBtn) {
    scrollTopBtn.classList.toggle("active", window.scrollY > 500);
  }
});

if (scrollTopBtn) {
  scrollTopBtn.addEventListener("click", () => {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
  });
}

// Active Navigation Link on Scroll
window.addEventListener("scroll", () => {
  const sections = document.querySelectorAll("section");
  const scrollY = window.pageYOffset;

  sections.forEach((current) => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop - 50;
    const id = current.getAttribute("id");

    const navLink = document.querySelector(
      ".nav-items a[href*=" + id + "]"
    );

    if (navLink) {
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLink.classList.add("active");
      } else {
        navLink.classList.remove("active");
      }
    }
  });
});

// Mobile Navigation Menu
const menuBtn = document.querySelector(".nav-menu-btn");
const closeBtn = document.querySelector(".nav-close-btn");
const navigation = document.querySelector(".navigation");
const navItems = document.querySelectorAll(".nav-items a");

if (menuBtn && navigation) {
  menuBtn.addEventListener("click", () => {
    navigation.classList.add("active");
  });
}

if (closeBtn && navigation) {
  closeBtn.addEventListener("click", () => {
    navigation.classList.remove("active");
  });
}

navItems.forEach((navItem) => {
  navItem.addEventListener("click", () => {
    if (navigation) {
      navigation.classList.remove("active");
    }
  });
});

// ScrollReveal Animations
if (typeof ScrollReveal !== "undefined") {
  ScrollReveal({
    distance: "60px",
    duration: 2500,
    delay: 100,
  });

  ScrollReveal().reveal(
    ".home .info h2, .section-title-01, .section-title-02",
    { delay: 500, origin: "left" }
  );

  ScrollReveal().reveal(
    ".home .info h3, .home .info p, .about-info .btn",
    { delay: 600, origin: "right" }
  );

  ScrollReveal().reveal(".home .info .btn", {
    delay: 700,
    origin: "bottom",
  });

  ScrollReveal().reveal(".contact-left li, .contact-left h2", {
    delay: 500,
    origin: "left",
    interval: 200,
  });

  ScrollReveal().reveal(".home-img, .about-img", {
    delay: 500,
    origin: "bottom",
  });

  ScrollReveal().reveal(".about .description, .contact-right", {
    delay: 500,
    origin: "right",
  });

  ScrollReveal().reveal(".skills-description, .contact-left h2", {
    delay: 700,
    origin: "left",
  });

  ScrollReveal().reveal(".education, .projects .img-card", {
    delay: 800,
    origin: "bottom",
    interval: 200,
  });

  ScrollReveal().reveal("footer, .group", {
    delay: 500,
    origin: "top",
    interval: 200,
  });
}
