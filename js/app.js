const toggle = document.getElementById("nav-toggle");
const nav = document.getElementById("nav");

toggle.addEventListener("click", () => {
  const aberta = nav.classList.toggle("aberta");
  toggle.setAttribute("aria-expanded", aberta);
});

document.querySelectorAll(".nav-list a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("aberta");
    toggle.setAttribute("aria-expanded", "false");
  });
});

// Revela as seções ao rolar, uma única vez cada uma
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visivel");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll("section").forEach((sec) => {
  sec.classList.add("revelar");
  observer.observe(sec);
});
