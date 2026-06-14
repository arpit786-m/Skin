// ===== NAVBAR SCROLL =====
window.addEventListener('scroll', function () {
  var navbar = document.getElementById('navbar');
  if (window.scrollY > 50) {
    navbar.style.boxShadow = '0 4px 24px rgba(14,43,92,0.14)';
  } else {
    navbar.style.boxShadow = '0 2px 16px rgba(14,43,92,0.08)';
  }
});

// ===== HAMBURGER MENU =====
document.getElementById('hamburger').addEventListener('click', function () {
  var links = document.getElementById('nav-links');
  links.classList.toggle('open');
});

// Close menu on link click
document.querySelectorAll('.nav-links a').forEach(function (link) {
  link.addEventListener('click', function () {
    document.getElementById('nav-links').classList.remove('open');
  });
});

// ===== FAQ ACCORDION =====
function toggleFaq(btn) {
  var item = btn.parentElement;
  var isOpen = item.classList.contains('open');
  // Close all
  document.querySelectorAll('.faq-item').forEach(function (el) {
    el.classList.remove('open');
  });
  // Open clicked if it was closed
  if (!isOpen) {
    item.classList.add('open');
  }
}

// ===== CONTACT FORM =====
function handleForm(e) {
  e.preventDefault();
  window.location.href = 'maintenance.html';
}

// ===== SCROLL ANIMATIONS =====
var observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.service-card, .why-card, .tcard, .ba-card, .faq-item').forEach(function (el) {
  el.style.opacity = '0';
  el.style.transform = 'translateY(28px)';
  el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
  observer.observe(el);
});
