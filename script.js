// =====================================
// 1. MENU HAMBURGER (Versi Mobile)
// =====================================
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  // Tutup menu otomatis saat salah satu link diklik
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
    });
  });
}

// =====================================
// 2. CAROUSEL SLIDE
// =====================================
const carouselImg = document.querySelector(".carousel-img");
const prevBtn = document.querySelector(".carousel-arrow.left");
const nextBtn = document.querySelector(".carousel-arrow.right");

// Daftar gambar slide (silakan tambah/ganti sesuai nama file di folder assets/)
const slides = [
  "assets/carousel-1.jpg",
  "assets/carousel-2.jpg",
  "assets/carousel-3.jpg",
];

let currentSlide = 0;

function updateSlide() {
  if (carouselImg) {
    carouselImg.src = slides[currentSlide];
  }
}

if (prevBtn && nextBtn) {
  nextBtn.addEventListener("click", () => {
    currentSlide = (currentSlide + 1) % slides.length;
    updateSlide();
  });

  prevBtn.addEventListener("click", () => {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    updateSlide();
  });
}
