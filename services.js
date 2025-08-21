


const observer3 = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal");
        entry.target.classList.remove("hidden");
        //observer.unobserve(entry.target);
      } /* else {
entry.target.classList.remove('reveal');
entry.target.classList.remove('hidden');
}*/
    });
  },
  { threshold: 1.0 }
);

const section3 = document.getElementById("card3");
observer3.observe(section3);

const observer4 = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal");
        entry.target.classList.remove("hidden");
        //observer.unobserve(entry.target);
      } /* else {
entry.target.classList.remove('reveal');
entry.target.classList.remove('hidden');
}*/
    });
  },
  { threshold: 1.0 }
);

const section4 = document.getElementById("card4");
observer4.observe(section4);

const observer5 = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal");
        entry.target.classList.remove("hidden");
        //observer.unobserve(entry.target);
      } /* else {
entry.target.classList.remove('reveal');
entry.target.classList.remove('hidden');
}*/
    });
  },
  { threshold: 1.0 }
);

const section5 = document.getElementById("card5");
observer5.observe(section5);

const observer6 = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal");
        entry.target.classList.remove("hidden");
        //observer.unobserve(entry.target);
      } /* else {
entry.target.classList.remove('reveal');
entry.target.classList.remove('hidden');
}*/
    });
  },
  { threshold: 1.0 }
);

const section6 = document.getElementById("card6");
observer6.observe(section6);

const observer7 = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal");
        entry.target.classList.remove("hidden");
        //observer.unobserve(entry.target);
      } /* else {
entry.target.classList.remove('reveal');
entry.target.classList.remove('hidden');
}*/
    });
  },
  { threshold: 1.0 }
);

const section7 = document.getElementById("how-it-works-h2");
observer7.observe(section7);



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