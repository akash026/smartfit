// gymFinder.js

document.addEventListener("DOMContentLoaded", function () {
    // Initialize the map and set default view (0, 0) before actual user location is fetched
    const map = L.map('map').setView([0, 0], 13);

    // Load map tiles from OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    // Use setTimeout to ensure the map container is fully loaded
    setTimeout(() => {
        map.invalidateSize();
    }, 500);

    const gymList = document.getElementById('gym-results');

    if (navigator.geolocation) {
        // Request user's location with high accuracy
        navigator.geolocation.getCurrentPosition(
            function (position) {
                const userLocation = [position.coords.latitude, position.coords.longitude];
                map.setView(userLocation, 17);

                // Recalculate map size after setting the user location view
                map.whenReady(() => {
                    map.invalidateSize();
                });

                // Add a marker to show the user's current location
                const userMarker = L.marker(userLocation).addTo(map);
                userMarker.bindPopup("You are here!<br>Searching for nearby gyms...").openPopup();

                // Fetch gyms nearby using the Foursquare API
                fetch(`https://api.foursquare.com/v3/places/search?query=gym&ll=${position.coords.latitude},${position.coords.longitude}&radius=2000&limit=10`, {
                    method: "GET",
                    headers: {
                        "Accept": "application/json",
                        // Replace with your actual Foursquare API Key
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

                    // Display gym results if found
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

                            // Add gym to the list of results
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
                .catch(error => {
                    console.error("Error fetching gym data:", error);
                    gymList.innerHTML = '<li>Error fetching gym data. Please try again later.</li>';
                });
            },
            function (error) {
                // Handle geolocation errors
                console.error("Geolocation error: " + error.message);
                gymList.innerHTML = '<li>Could not get your location. Please allow location access.</li>';
            },
            {
                enableHighAccuracy: true,  // Request high accuracy location
                timeout: 10000,            // Timeout after 10 seconds
                maximumAge: 0              // Do not use cached location
            }
        );
    } else {
        // If geolocation is not supported by the browser
        console.error("Geolocation is not supported by this browser.");
        gymList.innerHTML = '<li>Geolocation is not supported by your browser.</li>';
    }
});
