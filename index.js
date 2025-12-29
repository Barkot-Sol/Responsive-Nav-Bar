let hamburgerEL = document.querySelector(".hamburger");
let sidebarEL = document.querySelector(".sidebar");

hamburgerEL.addEventListener("click", function() {
    hamburgerEL.classList.toggle("active");
    sidebarEL.classList.toggle("active");
});