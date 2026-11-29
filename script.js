
// MENU NAVIGASI MOBILE

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", function () {

    navMenu.classList.toggle("active");

    if (navMenu.classList.contains("active")) {
        menuToggle.textContent = "✕";
    } else {
        menuToggle.textContent = "☰";
    }

});

// TUTUP MENU SETELAH DIKLIK

document.querySelectorAll(".nav-menu a").forEach(function(link) {

    link.addEventListener("click", function() {

        navMenu.classList.remove("active");
        menuToggle.textContent = "☰";

    });

});

// TAHUN OTOMATIS

document.getElementById("year").textContent =
    new Date().getFullYear();
