<?php
$location = $_GET['location'];
$apiKey = 'YOUR_GOOGLE_PLACES_API_KEY';
$url = "https://maps.googleapis.com/maps/api/geocode/json?address=" . urlencode($location) . "&key=" . $apiKey;

$response = file_get_contents($url);
$data = json_decode($response, true);

if (!empty($data['results'])) {
    $lat = $data['results'][0]['geometry']['location']['lat'];
    $lng = $data['results'][0]['geometry']['location']['lng'];
    echo json_encode(['lat' => $lat, 'lng' => $lng]);
} else {
    echo json_encode(['lat' => null, 'lng' => null]);
}
?>
