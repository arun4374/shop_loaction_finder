<?php

// Database configuration
$host = 'localhost';
$user = 'root'; 
$password = ''; 
$database = 'shop_data';

// Connect to the database
$conn = new mysqli($host, $user, $password, $database);
if ($conn->connect_error) {
    die(json_encode(['status' => 'error', 'message' => 'Database connection failed: ' . $conn->connect_error]));
}

// Validate and sanitize inputs
$latitude = filter_var($_POST['latitude'], FILTER_VALIDATE_FLOAT);
$longitude = filter_var($_POST['longitude'], FILTER_VALIDATE_FLOAT);
$radius = filter_var($_POST['radius'], FILTER_VALIDATE_FLOAT);
$type = filter_var($_POST['type'], FILTER_SANITIZE_STRING);

if (!$latitude || !$longitude || !$radius || !$type) {
    echo json_encode(['status' => 'error', 'message' => 'Invalid input parameters.']);
    exit;
}

// Calculate bounding box for radius filtering
$latRange = $radius / 111139; // Convert meters to latitude degrees
$lngRange = $radius / (111139 * cos(deg2rad($latitude)));

// Query the database for existing shops
$query = "SELECT * FROM shops WHERE latitude BETWEEN ? AND ? AND longitude BETWEEN ? AND ? AND type=?";
$stmt = $conn->prepare($query);
$stmt->bind_param(
    "ddddd",
    $latitude - $latRange,
    $latitude + $latRange,
    $longitude - $lngRange,
    $longitude + $lngRange,
    $type
);
$stmt->execute();
$result = $stmt->get_result();

// Return existing shop data if found
if ($result->num_rows > 0) {
    $shops = [];
    while ($row = $result->fetch_assoc()) {
        $shops[] = $row;
    }
    echo json_encode(['status' => 'success', 'data' => $shops]);
} else {
    // Fetch new data from Google Places API
    $apiKey = 'AlzaSyYvPDusRqIWNRXaQ35Opy92K8XHbzLZ-WP';
    $url = "https://maps.gomaps.pro/maps/api/place/nearbysearch/json?location=$latitude,$longitude&radius=$radius&type=$type&key=$apiKey";

    $response = @file_get_contents($url); // Suppress warnings
    if (!$response) {
        echo json_encode(['status' => 'error', 'message' => 'Failed to fetch data from Google API']);
        exit;
    }

    $data = json_decode($response, true);
    if (isset($data['results'])) {
        foreach ($data['results'] as $shop) {
            $name = $conn->real_escape_string($shop['name']);
            $shopType = isset($shop['types'][0]) ? $conn->real_escape_string($shop['types'][0]) : 'Unknown';
            $address = isset($shop['vicinity']) ? $conn->real_escape_string($shop['vicinity']) : 'No address';
            $rating = isset($shop['rating']) ? $shop['rating'] : 0;
            $location_id = $conn->real_escape_string($shop['place_id']);
            $lat = $shop['geometry']['location']['lat'];
            $lng = $shop['geometry']['location']['lng'];
        
            // Insert or update shop data in the database
            $insertQuery = "
                INSERT INTO shops (name, type, address, rating, location_id, latitude, longitude)
                VALUES (?, ?, ?, ?, ?, ?, ?)
                ON DUPLICATE KEY UPDATE 
                    name = VALUES(name), 
                    type = VALUES(type), 
                    address = VALUES(address), 
                    rating = VALUES(rating), 
                    latitude = VALUES(latitude), 
                    longitude = VALUES(longitude)";
            $insertStmt = $conn->prepare($insertQuery);
            $insertStmt->bind_param('sssdsdd', $name, $shopType, $address, $rating, $location_id, $lat, $lng);
            $insertStmt->execute();
        }
        
        echo json_encode(['status' => 'success', 'data' => $data['results']]);
    } else {
        echo json_encode(['status' => 'error', 'message' => 'No results from Google API']);
    }
}

// Close the database connection
$conn->close();

?>
