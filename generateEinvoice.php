<?php

header("Content-Type: application/json");

// Optional: allow requests from your website
header("Access-Control-Allow-Origin: https://symbiosistech.in");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

// Handle CORS preflight
if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit;
}

// Allow only POST
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode([
        "status" => 0,
        "message" => "Method Not Allowed"
    ]);
    exit;
}

// Read JSON sent from frontend
$payload = file_get_contents("php://input");

if (!$payload) {
    http_response_code(400);
    echo json_encode([
        "status" => 0,
        "message" => "No request body received."
    ]);
    exit;
}

// GSTZen API URL
$url = "https://my.gstzen.in/~gstzen/a/post-einvoice-data/einvoice-json/";

// Your GSTZen Token     388df88a-a654-4993-a7ac-17b3c1b4cb4f
$token = "388df88a-a654-4993-a7ac-17b3c1b4cb4f";

// Initialize cURL
$ch = curl_init($url);

curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => $payload,
    CURLOPT_HTTPHEADER => [
        "Content-Type: application/json",
        "Token: $token"
    ],
    CURLOPT_SSL_VERIFYPEER => true,
    CURLOPT_SSL_VERIFYHOST => 2,
    CURLOPT_CONNECTTIMEOUT => 30,
    CURLOPT_TIMEOUT => 60
]);

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);

if (curl_errno($ch)) {

    $error = curl_error($ch);
    curl_close($ch);

    http_response_code(500);

    echo json_encode([
        "status" => 0,
        "message" => "cURL Error",
        "error" => $error
    ]);

    exit;
}

curl_close($ch);

// Forward HTTP status code from GSTZen
http_response_code($httpCode);

// If GSTZen returned valid JSON, return it
$json = json_decode($response, true);

if (json_last_error() === JSON_ERROR_NONE) {
    echo json_encode($json);
} else {
    echo json_encode([
        "status" => 0,
        "message" => "Invalid response from GSTZen",
        "raw" => $response
    ]);
}