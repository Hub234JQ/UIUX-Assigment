//---------------hamburger menu-------------//
// Toggle navigation menu on mobile (for responsive navbar)
function toggleMenu() {
  // Get the navigation links container
  const nav = document.getElementById("navLinks");

  // Toggle the "show" class to either display or hide the menu
  nav.classList.toggle("show");
}



//---------------navbar-------------//
// Hide navbar when scrolling down, show when scrolling up
let prevScrollPos = window.pageYOffset; // Store the initial scroll position

window.addEventListener("DOMContentLoaded", () => {
  const navbar = document.querySelector(".navbar"); // Select the navbar element

  window.addEventListener("scroll", () => {
    const currentScrollPos = window.pageYOffset; // Current vertical scroll position

    // If user scrolls UP or is near the top of the page
    if (prevScrollPos > currentScrollPos || currentScrollPos < 10) {
      navbar.style.transform = "translateY(0)"; // Show navbar
    } else {
      // If user scrolls DOWN
      navbar.style.transform = "translateY(-100%)"; // Hide navbar by moving it off-screen
    }

    // Update the previous scroll position for the next scroll event
    prevScrollPos = currentScrollPos;
  });
});



//---------------scroll-to-top Button-------------//
// Show or hide the scroll-to-top button when scrolling
window.addEventListener("scroll", () => {
  const btn = document.getElementById("scrollTopBtn"); // Select the button

  // Get the vertical scroll distance from top
  const scrollTop = document.body.scrollTop || document.documentElement.scrollTop;

  // If scrolled more than 100px, show the button, else hide it
  btn.style.display = scrollTop > 100 ? "block" : "none";
});

// Scroll the page smoothly back to the top
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}
