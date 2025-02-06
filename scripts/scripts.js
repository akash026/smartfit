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
function initMap() {
  var map = L.map('map').setView([0, 0], 13);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);

  // Request user's current location
  if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(function(position) {
          var userLocation = [position.coords.latitude, position.coords.longitude];
          map.setView(userLocation, 15);

          var userMarker = L.marker(userLocation).addTo(map);
          userMarker.bindPopup("You are here!<br>Searching for nearby gyms...").openPopup();

          // Fetch real nearby gyms using Overpass API (OpenStreetMap)
          var query = `[out:json];node["leisure"="fitness_centre"](around:5000,${position.coords.latitude},${position.coords.longitude});out;`;
          fetch('https://overpass-api.de/api/interpreter?data=' + encodeURIComponent(query))
              .then(response => response.json())
              .then(data => {
                  data.elements.forEach(function(element) {
                      var gymLocation = [element.lat, element.lon];
                      var gymMarker = L.marker(gymLocation).addTo(map);
                      gymMarker.bindPopup("Gym: " + (element.tags.name || "Unnamed Gym"));
                  });
              })
              .catch(error => console.error("Error fetching gym data:", error));
      }, function(error) {
          console.error("Geolocation error: " + error.message);
      });
  } else {
      console.error("Geolocation is not supported by this browser.");
  }
}

// Run the map initialization after the DOM loads
document.addEventListener("DOMContentLoaded", initMap);
