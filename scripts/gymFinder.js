// OpenStreetMap Integration with Gym List
document.addEventListener("DOMContentLoaded", function () {
<<<<<<< HEAD
<<<<<<< HEAD
<<<<<<< HEAD
    // Initialize the map and set default view (0, 0) before actual user location is fetched
    const map = L.map('map').setView([0, 0], 13);

    // Load map tiles from OpenStreetMap
=======
    var map = L.map('map').setView([0, 0], 13);
>>>>>>> parent of 6a59152 (now2)
=======
    var map = L.map('map').setView([0, 0], 13);
>>>>>>> parent of 6a59152 (now2)
=======
    var map = L.map('map').setView([0, 0], 13);
>>>>>>> parent of 6a59152 (now2)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

<<<<<<< HEAD
<<<<<<< HEAD
<<<<<<< HEAD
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
=======
    const gymList = document.getElementById('gym-results');

    if (navigator.geolocation) {
=======
    const gymList = document.getElementById('gym-results');

    if (navigator.geolocation) {
>>>>>>> parent of 6a59152 (now2)
=======
    const gymList = document.getElementById('gym-results');

    if (navigator.geolocation) {
>>>>>>> parent of 6a59152 (now2)
        navigator.geolocation.getCurrentPosition(
            function (position) {
                var userLocation = [position.coords.latitude, position.coords.longitude];
                map.setView(userLocation, 17);

                var userMarker = L.marker(userLocation).addTo(map);
                userMarker.bindPopup("You are here!<br>Searching for nearby gyms...").openPopup();

                // Fetch gyms from Foursquare API
<<<<<<< HEAD
<<<<<<< HEAD
>>>>>>> parent of 6a59152 (now2)
=======
>>>>>>> parent of 6a59152 (now2)
=======
>>>>>>> parent of 6a59152 (now2)
                fetch(`https://api.foursquare.com/v3/places/search?query=gym&ll=${position.coords.latitude},${position.coords.longitude}&radius=2000&limit=10`, {
                    method: "GET",
                    headers: {
                        "Accept": "application/json",
<<<<<<< HEAD
<<<<<<< HEAD
<<<<<<< HEAD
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
=======
=======
>>>>>>> parent of 6a59152 (now2)
=======
>>>>>>> parent of 6a59152 (now2)
                        "Authorization": "fsq3Tk7EiQkeiEbMtaUU96itQqynDVswYdNd/fJnBBjFvyl=" // Replace with your Foursquare API Key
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
<<<<<<< HEAD
<<<<<<< HEAD
>>>>>>> parent of 6a59152 (now2)
=======
>>>>>>> parent of 6a59152 (now2)
=======
>>>>>>> parent of 6a59152 (now2)
                            const gymItem = document.createElement('li');
                            gymItem.innerHTML = `
                                <strong>${place.name}</strong><br>
                                <small>${place.location.formatted_address || "No Address"}</small>
                            `;
                            gymList.appendChild(gymItem);
                        });
<<<<<<< HEAD
<<<<<<< HEAD
<<<<<<< HEAD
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
=======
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
>>>>>>> parent of 6a59152 (now2)
=======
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
>>>>>>> parent of 6a59152 (now2)
=======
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
>>>>>>> parent of 6a59152 (now2)
