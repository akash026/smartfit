// Main script to load all feature-specific scripts dynamically
window.addEventListener('scroll', function() {
  const body = document.querySelector('body');
  const header = document.querySelector('.header-section');
  const scrollPosition = window.scrollY;

  // Apply fade effect
  if (scrollPosition > 50) {
      body.classList.add('scrolled');
      header.style.opacity = Math.max(1 - scrollPosition / 400, 0); // Smooth fading
  } else {
      body.classList.remove('scrolled');
      header.style.opacity = 1; // Reset opacity
  }

  // Apply parallax effect
  header.style.transform = `translateY(${scrollPosition * 0.5}px)`; // Adjust speed if needed
});

document.addEventListener("DOMContentLoaded", function() {
  const scripts = [
      "scripts/aiWorkout.js",
      "scripts/gymFinder.js",
      "scripts/virtualCoach.js",
      "scripts/ecoWorkouts.js"
  ];
  
  scripts.forEach(script => {
      let scriptTag = document.createElement("script");
      scriptTag.src = script;
      document.body.appendChild(scriptTag);
  });
});
