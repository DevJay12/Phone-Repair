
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


const counters = document.querySelectorAll(".counter");

const options = {
  threshold: 0.5, // Trigger when 50% visible
};
const startCount = (counter) => {
  const updateCount = () => {
    const target = +counter.getAttribute("data-target");
    const count = +counter.innerText;
    const speed = 200;
    const increment = target / speed;
    if (count < target) {
      counter.innerText = Math.ceil(count + increment);
      setTimeout(updateCount, 10);
    } else {
      counter.innerText = target.toLocaleString();
    }
  };
  updateCount();
};
const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const counter = entry.target;
      startCount(counter);
      observer.unobserve(counter); // Ensure it only runs once
    }
  });
}, options);

counters.forEach((counter) => {
  observer.observe(counter);
});

const observer1 = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal");
        entry.target.classList.remove("hidden");
        //observer.unobserve(entry.target);
      } /*  else {
entry.target.classList.remove('reveal');
entry.target.classList.remove('hidden');
}*/
    });
  },
  { threshold: 1.0 }
);

const section1 = document.getElementById("counters-section-h2");
observer1.observe(section1);

const observer2 = new IntersectionObserver(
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

const section2 = document.getElementById("why-choose-us-h2");
observer2.observe(section2);




