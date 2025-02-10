const FOURSQUARE_API_KEY = "fsq3Tk7EiQkeiEbMtaUU96itQqynDVswYdNd/fJnBBjFvyl=";

// OpenStreetMap Integration with Gym List
document.addEventListener("DOMContentLoaded", function () {
    var map = L.map('map').setView([0, 0], 13);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    const gymList = document.getElementById('gym-results');

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            function (position) {
                var userLocation = [position.coords.latitude, position.coords.longitude];
                map.setView(userLocation, 17);

                var userMarker = L.marker(userLocation).addTo(map);
                userMarker.bindPopup("You are here!<br>Searching for nearby gyms...").openPopup();

                // Fetch gyms from Foursquare API
                fetch(`https://api.foursquare.com/v3/places/search?query=gym&ll=${position.coords.latitude},${position.coords.longitude}&radius=2000&limit=10`, {
                    method: "GET",
                    headers: {
                        "Accept": "application/json",
                        "Authorization": FOURSQUARE_API_KEY
                    }
                })
                    .then(response => response.json())
                    .then(data => {
                        gymList.innerHTML = ''; // Clear previous results
                        data.results.forEach(function (place) {
                            var gymLocation = [place.geocodes.main.latitude, place.geocodes.main.longitude];
                            var gymMarker = L.marker(gymLocation).addTo(map);
                            gymMarker.bindPopup(`Gym: ${place.name}<br>Address: ${place.location.formatted_address || "No Address"}`);

                            // Add gym to the list
                            const gymItem = document.createElement('li');
                            gymItem.innerHTML = `
                                <strong>${place.name}</strong><br>
                                <small>${place.location.formatted_address || "No Address"}</small>
                            `;
                            gymList.appendChild(gymItem);
                        });
                    })
                    .catch(error => console.error("Error fetching gym data:", error));
            },
            function (error) {
                console.error("Geolocation error: " + error.message);
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0
            }
        );
    } else {
        console.error("Geolocation is not supported by this browser.");
    }
});