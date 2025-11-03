<?php
include 'db_connection.php'; // Add your database connection logic

$lat = $_GET['lat'];
$lng = $_GET['lng'];
$radius = 5000; // Default radius in meters

$sql = "SELECT * FROM shops 
        WHERE ST_Distance_Sphere(
                point(longitude, latitude), 
                point($lng, $lat)
             ) <= $radius";
$result = $conn->query($sql);

$shops = [];
if ($result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        $shops[] = $row;
    }
}
echo json_encode($shops);
?>
