const scrollButton = document.getElementById("scrollButton");
const revealTargets = document.querySelectorAll(".section, .panel, .project-card, .footer");

revealTargets.forEach((element) => element.classList.add("reveal"));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  },
  {
    threshold: 0.14,
  }
);

revealTargets.forEach((element) => observer.observe(element));

const toggleScrollButton = () => {
  if (window.scrollY > 500) {
    scrollButton.classList.add("visible");
  } else {
    scrollButton.classList.remove("visible");
  }
};

window.addEventListener("scroll", toggleScrollButton, { passive: true });
toggleScrollButton();

scrollButton.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
