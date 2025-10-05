// Optional Scroll Animation
window.addEventListener('scroll', () => {
  document.querySelectorAll('.section, .image-section').forEach(sec => {
    const secTop = sec.getBoundingClientRect().top;
    if (secTop < window.innerHeight - 100) {
      sec.style.opacity = 1;
      sec.style.transform = 'translateY(0)';
    }
  });
});

// Initial animation setup
document.querySelectorAll('.section, .image-section').forEach(sec => {
  sec.style.opacity = 0;
  sec.style.transition = 'all 0.6s ease-out';
  sec.style.transform = 'translateY(20px)';
});
