const FOURSQUARE_API_KEY = "fsq3Tk7EiQkeiEbMtaUU96itQqynDVswYdNd/fJnBBjFvyl=";

document.addEventListener("DOMContentLoaded", function() {
    var map = L.map('map').setView([0, 0], 13);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            function(position) {
                var userLocation = [position.coords.latitude, position.coords.longitude];
                map.setView(userLocation, 17);

                var userMarker = L.marker(userLocation).addTo(map);
                userMarker.bindPopup("You are here!<br>Searching for nearby gyms...").openPopup();

                fetch(`https://api.foursquare.com/v3/places/search?query=gym&ll=${position.coords.latitude},${position.coords.longitude}&radius=5000&limit=10`, {
                    method: "GET",
                    headers: {
                        "Accept": "application/json",
                        "Authorization": FOURSQUARE_API_KEY 
                    }
                })
                .then(response => response.json())
                .then(data => {
                    data.results.forEach(function(place) {
                        if (place.geocodes && place.geocodes.main) {
                            var gymLocation = [place.geocodes.main.latitude, place.geocodes.main.longitude];
                            var gymMarker = L.marker(gymLocation).addTo(map);
                            gymMarker.bindPopup(`Gym: ${place.name}<br>Address: ${place.location.formatted_address || "No Address"}`);
                        }
                    });
                })
                .catch(error => console.error("Error fetching gym data:", error));
            },
            function(error) {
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
