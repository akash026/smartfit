// Handle fade-out effect of header on scroll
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

// Function to get a workout recommendation
function getWorkout() {
  const mood = document.getElementById('mood').value;
  let workout;
  switch (mood) {
      case 'relaxed':
          workout = 'Yoga or Meditation to maintain your calm';
          break;
      case 'stressed':
          workout = 'HIIT or Cardio to relieve stress and boost your energy';
          break;
      case 'energetic':
          workout = 'Intense cardio or weight training to channel your energy';
          break;
      case 'tired':
          workout = 'Stretching or Pilates to gently relieve fatigue';
          break;
      default:
          workout = 'Choose your mood to get a recommendation';
  }
  alert(`Recommended workout: ${workout}`);
}

// Function to get a low-equipment workout
function getLowEquipmentWorkout() {
  alert('Recommended Low-Equipment Workout: Push-ups, Squats, and Planks');
}
