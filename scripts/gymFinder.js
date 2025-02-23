// gymFinder.js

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

            // Add a marker for user's location
            const userMarker = new ol.Feature({
                geometry: new ol.geom.Point(ol.proj.fromLonLat([userLocation.lng, userLocation.lat]))
            });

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
