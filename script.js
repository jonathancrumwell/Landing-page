//Navbar: Highlight the link for the section currently in view
const navLinks = document.querySelectorAll(".navbar_wrap .nav a");
const sections = [...navLinks].map(link => document.querySelector(link.getAttribute("href")));
//The job of .map() is to go through every item in an array and perform an operation on that item,
//and produce a new array containing the result.//
function updateActiveLink(){
  //A section counts as current once its top passes the upper third layer of the screen
  const line = window.innerHeight / 3;
  let current = 0;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= line) current = i;
  })

  //The footer is too short to reach that line, so check for the page bottom
}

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

