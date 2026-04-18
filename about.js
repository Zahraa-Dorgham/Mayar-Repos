const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 80) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// FIXED: apply animation to ALL buttons
const buttons = document.querySelectorAll(".btn");

buttons.forEach(btn => {
  btn.addEventListener("mouseenter", () => {
    btn.style.transform = "scale(1.05)";
  });

  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "scale(1)";
  });
});
const slider = document.querySelector(".slider");

setInterval(() => {
  slider.scrollBy({
    left: 330,
    behavior: "smooth"
  });

  if (slider.scrollLeft + slider.clientWidth >= slider.scrollWidth) {
    setTimeout(() => {
      slider.scrollTo({
        left: 0,
        behavior: "smooth"
      });
    }, 500);
  }

}, 3000);