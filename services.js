/**
 * Video Modal Controller
 */

const modal = document.getElementById("videoModal");
const videoFrame = document.getElementById("videoFrame");
const closeModal = document.getElementById("closeModal");

// Replace the URL with your actual YouTube embed link
const youtubeUrl = "https://www.youtube.com/embed/h9dTYG1y21k?si=BjwPel4Es2sQpeIR";

// Function triggered by play-btn onclick
function openVideo() {
    if (modal && videoFrame) {
        modal.style.display = "block";
        videoFrame.src = youtubeUrl;
    }
}

// Close modal when clicking the 'X' button
if (closeModal) {
    closeModal.onclick = function() {
        modal.style.display = "none";
        videoFrame.src = ""; // Stop video playback
    };
}

// Close modal when clicking anywhere outside the content
window.onclick = function(event) {
    if (event.target === modal) {
        modal.style.display = "none";
        videoFrame.src = "";
    }
};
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