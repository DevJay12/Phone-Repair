

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");
hamburger.addEventListener("click", (e) => {
  e.stopPropagation(); // prevent body click from firing
  hamburger.classList.toggle("active");
  navLinks.classList.toggle("active");
});
// Close menu on body click
document.addEventListener("click", (e) => {
  if (navLinks.classList.contains("active")) {
    if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
      navLinks.classList.remove("active");
      hamburger.classList.remove("active");
    }
  }
});
// Optional: Close when a link is clicked

navLinks.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    navLinks.classList.remove("active");
    hamburger.classList.remove("active");
  }
});