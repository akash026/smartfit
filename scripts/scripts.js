// Handle fade-out effect of header on scroll
window.addEventListener('scroll', function () {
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
  
  // Function to get a workout recommendation based on mood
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
  
  // Function to display daily motivational tips
  function getDailyMotivation() {
    const tips = [
      'Believe in yourself and all that you are.',
      'Strive for progress, not perfection.',
      'The only bad workout is the one you didn’t do.',
      'Dream big, work hard, and stay focused.',
      'You are stronger than you think.'
    ];
    const randomTip = tips[Math.floor(Math.random() * tips.length)];
    alert(`Daily Motivation: ${randomTip}`);
  }
  
  // Function to provide virtual coach access
  function accessVirtualCoach() {
    alert('Accessing Virtual Coach... Connecting to your fitness expert.');
  }
  
  // Function to find local gyms (placeholder implementation)
  function findLocalGyms() {
    alert('Finding local gyms near you... Feature coming soon!');
  }
  
  // Function to suggest outdoor workouts
  function suggestOutdoorWorkouts() {
    alert('Outdoor Workout Suggestions: Go for a run, cycle through the park, or try beach yoga!');
  }
  
  // Function to collect user feedback
  function getUserFeedback() {
    const feedback = prompt('We value your feedback! How can we improve your workout experience?');
    if (feedback) {
      alert('Thank you for your feedback! We will work to improve your experience.');
    }
  }
  
  // Example buttons (replace with your HTML implementation)
  /*
  <button onclick="getWorkout()">Get Workout</button>
  <button onclick="getLowEquipmentWorkout()">Low-Equipment Workout</button>
  <button onclick="getDailyMotivation()">Daily Motivational Tip</button>
  <button onclick="accessVirtualCoach()">Access Virtual Coach</button>
  <button onclick="findLocalGyms()">Find Local Gym</button>
  <button onclick="suggestOutdoorWorkouts()">Outdoor Workout Suggestions</button>
  <button onclick="getUserFeedback()">Give Feedback</button>
  */
  
