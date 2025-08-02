// script.js

// Smooth scroll to sections
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Show alert when download links are clicked
document.querySelectorAll(".downloads a").forEach(button => {
  button.addEventListener("click", () => {
    alert("Download will begin shortly...");
  });
});
