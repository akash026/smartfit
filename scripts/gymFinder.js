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

    // Function to fetch nearby gyms (replace with actual API calls)
    function fetchNearbyGyms(location) {
        const gymResults = [
            { name: 'Gym 1', latitude: location.lat + 0.01, longitude: location.lng + 0.01 },
            { name: 'Gym 2', latitude: location.lat - 0.01, longitude: location.lng - 0.01 }
        ];

        gymList.innerHTML = '';  // Clear previous results

        gymResults.forEach(gym => {
            const gymItem = document.createElement('li');
            gymItem.innerHTML = `<strong>${gym.name}</strong>`;
            gymList.appendChild(gymItem);

            // Add gym marker to the map
            const gymMarker = L.marker([gym.latitude, gym.longitude]).addTo(map);
            gymMarker.bindPopup(`<strong>${gym.name}</strong>`);
        });
    }

    // Use geolocation to find user's location
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            function (position) {
                const userLocation = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                };

                // Set map view to user's location
                map.setView([userLocation.lat, userLocation.lng], 15);

                // Add a marker for user's location
                const userMarker = L.marker([userLocation.lat, userLocation.lng]).addTo(map);
                userMarker.bindPopup("You are here").openPopup();

                // Fetch nearby gyms
                fetchNearbyGyms(userLocation);
            },
            function (error) {
                console.error("Geolocation error: " + error.message);
                alert('Error fetching location. Please enable location services.');
            },
            {
                enableHighAccuracy: true,  // Request high accuracy for location
                timeout: 10000,            // 10 second timeout
                maximumAge: 0              // No cached location data
            }
        );
    } else {
        alert('Geolocation is not supported by your browser.');
    }
});
