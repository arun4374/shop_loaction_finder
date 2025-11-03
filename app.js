document.addEventListener('DOMContentLoaded', () => {
    const searchBar = document.getElementById('search-input');
    const radiusInput = document.getElementById('radiusInput');
    const shopTypeInput = document.getElementById('searchnput');
    const searchButton = document.getElementById('search-btn');
    const resultsContainer = document.getElementById('resultsContainer');

    // Attempt to get the user's location
    function getLocationAndFetchData() {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const latitude = position.coords.latitude;
                    const longitude = position.coords.longitude;
                    const radius = 1000;
                    const type = 'store';
                    // const radius = radiusInput.value || 1000; // Default radius if not provided
                    // const type = shopTypeInput.value || 'store'; // Default shop type

                    // Fetch and display shop data
                    fetchShopData(latitude, longitude, radius, type);
                },
                () => {
                    // Location access denied
                    resultsContainer.innerHTML = `
                        <p>Location access denied. Please search by location using the search bar.</p>
                    `;
                }
            );
        } else {
            resultsContainer.innerHTML = `
                <p>Your browser does not support location access. Please search manually.</p>
            `;
        }
    }

    // Fetch shop data from the backend
    function fetchShopData(latitude, longitude, radius, type) {
        fetch('fech_shops.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: `latitude=${latitude}&longitude=${longitude}&radius=${radius}&type=${type}`,
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'success') {
                    displayShops(data.data);
                } else {
                    resultsContainer.innerHTML = `
                        <p>${data.message || 'No shops found in the specified location.'}</p>
                    `;
                }
            })
            .catch((error) => {
                console.error('Error fetching data:', error);
                resultsContainer.innerHTML = `
                    <p>Failed to fetch shop data. Please try again later.</p>
                `;
            });
    }

    // Display shop data on the page
    function displayShops(shops) {
        if (shops.length === 0) {
            resultsContainer.innerHTML = `
                <p>No shops found in the specified location.</p>
            `;
            return;
        }

        const shopList = shops
            .map(
                (shop) => `
                    <div class="shop-item">
                        <h3>${shop.name}</h3>
                        <p><strong>Type:</strong> ${shop.type}</p>
                        <p><strong>Address:</strong> ${shop.address}</p>
                        <p><strong>Rating:</strong> ${shop.rating || 'N/A'}</p>
                    </div>
                `
            )
            .join('');

        resultsContainer.innerHTML = shopList;
    }

    // Search button click handler
    searchButton.addEventListener('click', () => {
        const searchQuery = searchBar.value.trim();
        const radius = radiusInput.value || 1000; // Default radius
        const type = shopTypeInput.value || 'store'; // Default shop type

        if (searchQuery) {
            // Geocode the search query to get coordinates
            geocodeLocation(searchQuery, radius, type);
        } else {
            getLocationAndFetchData(); // Use the user's current location
        }
    });

    // Geocode a location using Google Maps API
    function geocodeLocation(query, radius, type) {
        const apiKey = 'AlzaSyYvPDusRqIWNRXaQ35Opy92K8XHbzLZ-WP';
        const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
            query
        )}&key=${apiKey}`;

        fetch(url)
            .then((response) => response.json())
            .then((data) => {
                if (data.status === 'OK' && data.results.length > 0) {
                    const location = data.results[0].geometry.location;
                    fetchShopData(location.lat, location.lng, radius, type);
                } else {
                    resultsContainer.innerHTML = `
                        <p>Location not found. Please try another search query.</p>
                    `;
                }
            })
            .catch((error) => {
                console.error('Error geocoding location:', error);
                resultsContainer.innerHTML = `
                    <p>Failed to retrieve location data. Please try again later.</p>
                `;
            });
    }

    // Fetch default location data on page load
    getLocationAndFetchData();
});
