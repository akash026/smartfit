// gymFinder.js
<<<<<<< HEAD
<<<<<<< HEAD

// Initialize OpenLayers map
const map = new ol.Map({
    target: 'map',
    layers: [
        new ol.layer.Tile({
            source: new ol.source.OSM()  // OpenStreetMap tiles
        })
    ],
    view: new ol.View({
        center: ol.proj.fromLonLat([0, 0]),  // Default center before geolocation
        zoom: 2  // Initial zoom level
    })
});

// Function to fetch nearby gyms (replace with actual API calls)
function fetchNearbyGyms(location) {
    const gymResults = [
        { name: 'Gym 1', latitude: location.lat + 0.01, longitude: location.lng + 0.01 },
        { name: 'Gym 2', latitude: location.lat - 0.01, longitude: location.lng - 0.01 }
    ];
=======
=======
>>>>>>> parent of 4a69124 (now4)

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
>>>>>>> parent of 4a69124 (now4)

    const gymList = document.getElementById('gym-results');
    gymList.innerHTML = '';  // Clear previous results

    gymResults.forEach(gym => {
        const gymItem = document.createElement('li');
        gymItem.innerHTML = `<strong>${gym.name}</strong>`;
        gymList.appendChild(gymItem);

        // Add gym marker to the map
        const gymMarker = new ol.Feature({
            geometry: new ol.geom.Point(ol.proj.fromLonLat([gym.longitude, gym.latitude]))
        });

        const vectorSource = new ol.source.Vector({
            features: [gymMarker]
        });

<<<<<<< HEAD
<<<<<<< HEAD
        const markerLayer = new ol.layer.Vector({
            source: vectorSource
        });

        map.addLayer(markerLayer);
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
            map.getView().setCenter(ol.proj.fromLonLat([userLocation.lng, userLocation.lat]));
            map.getView().setZoom(15);
=======
=======
>>>>>>> parent of 4a69124 (now4)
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
>>>>>>> parent of 4a69124 (now4)

            // Add a marker for user's location
            const userMarker = new ol.Feature({
                geometry: new ol.geom.Point(ol.proj.fromLonLat([userLocation.lng, userLocation.lat]))
            });

<<<<<<< HEAD
<<<<<<< HEAD
            const userMarkerSource = new ol.source.Vector({
                features: [userMarker]
            });

            const userMarkerLayer = new ol.layer.Vector({
                source: userMarkerSource
            });

            map.addLayer(userMarkerLayer);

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
=======
=======
>>>>>>> parent of 4a69124 (now4)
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
<<<<<<< HEAD
>>>>>>> parent of 4a69124 (now4)
=======
>>>>>>> parent of 4a69124 (now4)
