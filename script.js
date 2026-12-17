//Navbar: Highlight the link for the section currently in view
const navLinks = document.querySelectorAll(".navbar_wrap .nav a");
const sections = 

//Script for the Carousel controls
const carousel = document.querySelector(".carousel");
const prevBtn = document.querySelector('.carousel-controls button[aria-label = "Previous"]');
const nextBtn = document.querySelector('.carousel-controls button[aria-label = "Next"]');

function scrollCarousel(direction){
  const card = carousel.querySelector(".card");
  const step = card.offsetWidth + 24;
  carousel.scrollBy({
    left: direction * step,
    behavior: "smooth"
  });
}
prevBtn.addEventListener("click", () => scrollCarousel(-1));
nextBtn.addEventListener("click", () => scrollCarousel(1));

