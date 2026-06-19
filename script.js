// DARK MODE FIXED
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
document.body.classList.toggle("dark-mode");

themeBtn.textContent =
document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
});

// MOBILE MENU
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {
menu.style.display = menu.style.display === "flex" ? "none" : "flex";
});

// COUNTERS
function counter(id, target){
let count = 0;

let interval = setInterval(() => {
count++;
document.getElementById(id).innerText = count + "+";

if(count >= target){
clearInterval(interval);
}
}, 20);
}

counter("clients",120);
counter("projects",250);
counter("experience",5);

const images = [
  "images/img1.png",
  "images/img2.png",
  "images/img3.png"
];
let current = 0;
const slider = document.getElementById("slider");

setInterval(() => {
  current = (current + 1) % images.length;
  slider.src = images[current];
}, 3000);