// document.getElementById('searchBtn').addEventListener('click', () => {
//     const latitude = userLatitude; // Get user latitude
//     const longitude = userLongitude; // Get user longitude
//     const radius = document.getElementById('radiusInput').value; // Radius input
//     const type = document.getElementById('typeInput').value; // Type input

//     fetch('fetch_shops.php', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ latitude, longitude, radius, type }),
//     })
//         .then(response => response.json())
//         .then(data => {
//             if (data.status === 'success') {
//                 // Render shop cards on the frontend
//                 renderShopCards(data.data);
//             } else {
//                 console.error(data.message);
//             }
//         })
//         .catch(error => console.error('Error:', error));
// });

// function renderShopCards(shops) {
//     const container = document.getElementById('shopContainer');
//     container.innerHTML = ''; // Clear previous results

//     shops.forEach(shop => {
//         const shopCard = `
//       <div class="card container">
//         <div class="top-section">
//           <i class="fas fa-utensils"></i>
//           <div class="border"></div>
//           <div class="icons">
//             <a>${shop.type}</a>
//           </div>
//         </div>
//         <div class="card-body">
//           <div class="title">
//             <h2 class="name">${shop.name}</h2>
//           </div>
          
//           <div class="adress">
//             <i class="bi bi-geo-alt"></i>
//             <p class="cart-adress">${shop.address}</p>
//           </div>
//           <div class="rating">
//             <div class="rate-card">
//               <svg width="24" height="24" fill="none" aria-hidden="true" class="mr-1 stroke-current dark:stroke-indigo-500">
//                 <path d="m12 5 2 5h5l-4 4 2.103 5L12 16l-5.103 3L9 14l-4-4h5l2-5Z" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
//               </svg>
//               <span class="rate"> ${shop.rating} <span>(128)</span></span>
//             </div>
//             <a href="#">Details</a>
//           </div>
         
//         </div>
//         <i class="bi bi-heart-fill addcart" ></i>
//       </div>
//         `;
//         container.innerHTML += shopCard;
//     });
// }





document.addEventListener("DOMContentLoaded", () => {
    // Check for location access
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            position => {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;

                // Fetch default location shops
                fetchShops(lat, lng);
            },
            error => {
                // If user denies location access
                document.getElementById("location-error").style.display = "block";
            }
        );
    } else {
        // Geolocation not supported
        document.getElementsByTagName('body').innerText = "Geolocation is not supported by this browser.";
        document.getElementsByTagName('body').style.display = "block";
    }

    // Search bar functionality
    const searchButton = document.getElementById("search-btn");
    searchButton.addEventListener("click", () => {
        const searchValue = document.getElementById("search-input").value;
        if (searchValue.trim() !== "") {
            // Use the Google Places API to get coordinates of the searched location
            fetchCoordinates(searchValue);
        } else {
            alert("Please enter a location to search!");
        }
    });
});

// Fetch shops by coordinates
function fetchShops(lat, lng) {
    fetch(`/fetchShops.php?lat=${lat}&lng=${lng}`)
        .then(response => response.json())
        .then(data => displayShops(data))
        .catch(error => console.error("Error fetching shops:", error));
}

// Fetch coordinates for a search value
function fetchCoordinates(location) {
    fetch(`/fetchCoordinates.php?location=${encodeURIComponent(location)}`)
        .then(response => response.json())
        .then(data => {
            if (data.lat && data.lng) {
                fetchShops(data.lat, data.lng);
            } else {
                alert("Location not found!");
            }
        })
        .catch(error => console.error("Error fetching coordinates:", error));
}

// Display shops dynamically
function displayShops(shops) {
    const shopContainer = document.getElementById("shop-container");
    shopContainer.innerHTML = ""; // Clear previous results

    if (shops.length === 0) {
        shopContainer.innerHTML = "<p>No shops found for this location.</p>";
        return;
    }

    shops.forEach(shop => {
        const shopCard = `
      <div class="card container">
        <div class="top-section">
          <i class="fas fa-utensils"></i>
          <div class="border"></div>
          <div class="icons">
            <a>${shop.type}</a>
          </div>
        </div>
        <div class="card-body">
          <div class="title">
            <h2 class="name">${shop.name}</h2>
          </div>
          
          <div class="adress">
            <i class="bi bi-geo-alt"></i>
            <p class="cart-adress">${shop.address}</p>
          </div>
          <div class="rating">
            <div class="rate-card">
              <svg width="24" height="24" fill="none" aria-hidden="true" class="mr-1 stroke-current dark:stroke-indigo-500">
                <path d="m12 5 2 5h5l-4 4 2.103 5L12 16l-5.103 3L9 14l-4-4h5l2-5Z" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
              </svg>
              <span class="rate"> ${shop.rating} <span>(128)</span></span>
            </div>
            <a href="#">Details</a>
          </div>
         
        </div>
        <i class="bi bi-heart-fill addcart" ></i>
      </div>
        `;
        container.innerHTML += shopCard;
    });
}
