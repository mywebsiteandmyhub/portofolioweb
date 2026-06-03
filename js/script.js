// script.js — Portfolio

// =============================================
// Tahun otomatis di footer
// =============================================
document.getElementById('year').textContent = new Date().getFullYear();


// =============================================
// Hamburger menu toggle (mobile)
// =============================================
const navToggle = document.querySelector('.nav-toggle');
const navLinks  = document.querySelector('.nav-links');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Tutup menu kalau klik salah satu link
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});


// =============================================
// Scroll: aktifkan .fade-in saat elemen terlihat
// =============================================
const fadeEls = document.querySelectorAll(
  '.hero-inner, .about-grid, .project-card, .skill-group, .contact-inner'
);

// Tambah class fade-in ke semua elemen target
fadeEls.forEach(el => el.classList.add('fade-in'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); // cukup sekali
    }
  });
}, { threshold: 0.15 });

fadeEls.forEach(el => observer.observe(el));


// =============================================
// Navbar: tambah shadow saat scroll ke bawah
// =============================================
const header = document.querySelector('.site-header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 30) {
    header.style.boxShadow = '0 2px 16px rgba(0,0,0,0.07)';
  } else {
    header.style.boxShadow = 'none';
  }
});