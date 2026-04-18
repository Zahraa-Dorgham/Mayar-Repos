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


// Optional smooth hover scaling for button
const btn = document.querySelector(".btn");

btn.addEventListener("mouseenter", () => {
  btn.style.transform = "scale(1.05)";
});

btn.addEventListener("mouseleave", () => {
  btn.style.transform = "scale(1)";
});