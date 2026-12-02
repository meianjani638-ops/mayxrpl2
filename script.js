
const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

// Membuka dan menutup menu
menuToggle.addEventListener("click", () => {
    const isOpen = navbar.classList.toggle("show");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "×" : "☰";
});

// Menutup menu setelah diklik
document.querySelectorAll(".navbar a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("show");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    });
});

// Menampilkan tahun otomatis
document.getElementById("year").textContent =
    new Date().getFullYear();

// Memeriksa gambar
document.querySelectorAll("img").forEach(img => {
    img.addEventListener("error", () => {
        img.style.display = "none";
    });
});
