// Update the contact details below before publishing.
const CONTACT = {
  email: "your.email@example.com",
  linkedin: "https://www.linkedin.com/in/your-profile",
  github: "https://github.com/your-username",
  x: "https://x.com/your-handle",
  devto: "https://dev.to/your-username",
  orcid: "https://orcid.org/your-orcid-id",
  tryhackme: "https://tryhackme.com/p/your-username"
};

document.getElementById("year").textContent = new Date().getFullYear();

const emailLink = document.getElementById("email-link");
emailLink.href = `mailto:${CONTACT.email}`;
const linkedinLink = document.getElementById("linkedin-link");
const githubLink = document.getElementById("github-link");
linkedinLink.href = CONTACT.linkedin;
githubLink.href = CONTACT.github;

const extraLinks = {
  "x-link": CONTACT.x,
  "devto-link": CONTACT.devto,
  "orcid-link": CONTACT.orcid,
  "tryhackme-link": CONTACT.tryhackme
};
Object.entries(extraLinks).forEach(([id, url]) => {
  const el = document.getElementById(id);
  el.href = url;
  el.addEventListener("click", event => {
    if (/your-/.test(el.href)) {
      event.preventDefault();
      alert("Add your real profile URL in script.js before publishing this portfolio.");
    }
  });
});

// Keep placeholder social links from navigating until real URLs are added.
[linkedinLink, githubLink].forEach(link => {
  link.addEventListener("click", event => {
    if (link.href.endsWith("/your-profile") || link.href.endsWith("/your-username")) {
      event.preventDefault();
      alert("Add your real profile URL in script.js before publishing this portfolio.");
    }
  });
});

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
