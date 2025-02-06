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

// Google Maps API - Gym Finder
function initMap() {
  const location = { lat: -34.397, lng: 150.644 };
  const map = new google.maps.Map(document.getElementById('map'), {
      zoom: 10,
      center: location,
  });
}
