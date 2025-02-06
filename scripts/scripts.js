// AI Workout Recommendation
function getWorkout() {
  const mood = document.getElementById('mood').value;
  let workout;
  switch (mood) {
      case 'relaxed':
          workout = 'Yoga or Meditation to maintain your calm';
          break;
      case 'stressed':
          workout = 'HIIT or Cardio to relieve stress';
          break;
      case 'energetic':
          workout = 'Strength training or intense running';
          break;
      case 'tired':
          workout = 'Light stretching or a relaxing walk';
          break;
      default:
          workout = 'Select your mood to get a workout';
  }
  document.getElementById('workout-result').innerText = workout;
}

// Eco-Friendly Workout Recommendation
function getEcoWorkout() {
  document.getElementById('eco-workout-result').innerText = 
      'Recommended Outdoor Workout: Jogging, Bodyweight Exercises, or Yoga in the Park';
}

// OpenStreetMap + Leaflet.js for Gym Finder
document.addEventListener("DOMContentLoaded", function() {
  var map = L.map('map').setView([51.505, -0.09], 13); // Default location

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);

  // Add a marker for demonstration
  var marker = L.marker([51.505, -0.09]).addTo(map);
  marker.bindPopup("You are here!<br>Find the best gyms around.").openPopup();
});
