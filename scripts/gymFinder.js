// gymFinder.js

document.addEventListener("DOMContentLoaded", function () {
    const map = L.map('map').setView([0, 0], 13);
  
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);
  
    const gymList = document.getElementById('gym-results');
  
    // Use setTimeout to ensure the map container is visible before Leaflet calculates size
    setTimeout(() => {
      map.invalidateSize();
    }, 500);
  
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        function (position) {
          const userLocation = [position.coords.latitude, position.coords.longitude];
          map.setView(userLocation, 17);
  
          // Recalculate map size after setting view
          map.whenReady(() => {
            map.invalidateSize();
          });
  
          const userMarker = L.marker(userLocation).addTo(map);
          userMarker.bindPopup("You are here!<br>Searching for nearby gyms...").openPopup();
  
          // Fetch gyms from Foursquare API
          fetch(`https://api.foursquare.com/v3/places/search?query=gym&ll=${position.coords.latitude},${position.coords.longitude}&radius=2000&limit=10`, {
            method: "GET",
            headers: {
              "Accept": "application/json",
              // Replace with your own Foursquare API Key
              "Authorization": "fsq3Tk7EiQkeiEbMtaUU96itQqynDVswYdNd/fJnBBjFvyl="
            }
          })
          .then(response => {
            console.log("Foursquare response status:", response.status);
            return response.json();
          })
          .then(data => {
            console.log("Foursquare data:", data);
            gymList.innerHTML = ''; // Clear previous results
            if (data.results && data.results.length > 0) {
              data.results.forEach(function (place) {
                const gymLocation = [
                  place.geocodes.main.latitude,
                  place.geocodes.main.longitude
                ];
                const gymMarker = L.marker(gymLocation).addTo(map);
                gymMarker.bindPopup(`
                  <strong>Gym: ${place.name}</strong><br>
                  Address: ${place.location.formatted_address || "No Address"}
                `);
  
                // Add gym to the list
                const gymItem = document.createElement('li');
                gymItem.innerHTML = `
                  <strong>${place.name}</strong><br>
                  <small>${place.location.formatted_address || "No Address"}</small>
                `;
                gymList.appendChild(gymItem);
              });
            } else {
              gymList.innerHTML = '<li>No gyms found in this area.</li>';
            }
          })
          .catch(error => console.error("Error fetching gym data:", error));
        },
        function (error) {
          console.error("Geolocation error: " + error.message);
          gymList.innerHTML = '<li>Could not get your location. Please allow location access.</li>';
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0
        }
      );
    } else {
      console.error("Geolocation is not supported by this browser.");
      gymList.innerHTML = '<li>Geolocation not supported.</li>';
    }
  });
  