const hamburger = document.querySelector(".hamburger");
const container = document.querySelector(".container");
const dropdown = document.querySelector(".dropdown");
hamburger.addEventListener("click", () => {
  if (window.innerWidth <= 768) {
    container.classList.toggle("active");
    hamburger.classList.toggle("change");
  }
});
dropdown.addEventListener("click", () => {
  if (window.innerWidth <= 768) {
    dropdown.classList.toggle("active");
  }
});
document.addEventListener("click", (e) => {
  if (
    window.innerWidth <= 768 &&
    container.classList.contains("active") &&
    !container.contains(e.target) &&
    !hamburger.contains(e.target)
  ) {
    container.classList.remove("active");
    dropdown.classList.remove("active");
    hamburger.classList.remove("change");
  }
});