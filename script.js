// SMOOTH SCROLL FOR # LINKS
document.querySelectorAll("a[href^='#']").forEach(anchor => {
  anchor.addEventListener("click", function (e) {

    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      e.preventDefault();

      target.scrollIntoView({
        behavior: "smooth"
      });
    }

  });
});

// SECTION ANIMATION
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }

  });

});

sections.forEach(section => {
  section.classList.add("hidden");
  observer.observe(section);
});

// NAVBAR EFFECTS
window.addEventListener("scroll", () => {

  const navbar = document.querySelector(".navbar");

  if (window.scrollY > 50) {

    navbar.style.backgroundColor = "#c21d23";
    navbar.classList.add("shrink");

  } else {

    navbar.style.backgroundColor = "white";
    navbar.classList.remove("shrink");

  }

});

// DROPDOWN BUTTON
const dropdownBtn = document.querySelector(".dropdown-btn");

if (dropdownBtn) {

  dropdownBtn.addEventListener("click", () => {

    const content = document.querySelector(".dropdown-content");

    content.style.display =
      content.style.display === "block"
        ? "none"
        : "block";

  });

}