// main.js

// Intersection Observer for Dynamic Background Change
document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('.scroll-section, .header-section');
  const body = document.body;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const backgroundImage = entry.target.getAttribute('data-background');
          // Debug log:
          console.log("Setting background image:", backgroundImage);
          body.style.backgroundImage = backgroundImage || 'none';
          body.style.transition = 'background-image 1s ease-in-out';
          entry.target.classList.add('visible');
        }
      });
    },
    {
      threshold: 0.1, // Trigger when 10% of the section is visible
    }
  );

  sections.forEach((section) => {
    observer.observe(section);
  });

  // Back to Top Button
  const backToTopButton = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTopButton.classList.add('visible');
    } else {
      backToTopButton.classList.remove('visible');
    }
  });

  backToTopButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Dark/Light Mode Toggle
  const themeToggle = document.getElementById('theme-toggle');
  themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-mode');
  });

  // Hide Loader on Page Load
  window.addEventListener('load', () => {
    const loader = document.querySelector('.loader');
    loader.style.display = 'none';
  });
});
