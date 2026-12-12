<?php
// Server-side proxy. Keep Apps Script URL and secret here, never in browser code.
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
$scriptUrl = 'https://script.google.com/macros/s/AKfycbwZYvk4BY1AI9RX4MjliEzfdv8GeiwWdXr4_qr48W1S2BThGGfyYqJIgQwC1Zs21NhQ1g/exec';
$secret = 'PUNITH';
$month = isset($_GET['month']) ? preg_replace('/[^A-Za-z]/','',$_GET['month']) : 'September';
$year = isset($_GET['year']) ? preg_replace('/[^0-9]/','',$_GET['year']) : '2026';
if ($scriptUrl === 'PASTE_APPS_SCRIPT_WEB_APP_URL_HERE' || $secret === 'PASTE_MD_API_SECRET_HERE') { http_response_code(500); echo json_encode(['success'=>false,'message'=>'Configure the Apps Script URL and API secret in this PHP file.']); exit; }
$action = isset($_GET['action']) ? strtolower($_GET['action']) : 'dashboard';

if (!in_array($action, ['dashboard', 'pipeline', 'health'], true)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Invalid action']);
    exit;
}

$url = $scriptUrl . '?action=' . urlencode($action)
     . '&month=' . urlencode($month)
     . '&year=' . urlencode($year)
     . '&key=' . urlencode($secret);
$ch = curl_init($url); curl_setopt_array($ch,[CURLOPT_RETURNTRANSFER=>true,CURLOPT_FOLLOWLOCATION=>true,CURLOPT_TIMEOUT=>30]);
$response=curl_exec($ch);$err=curl_error($ch);$code=curl_getinfo($ch,CURLINFO_HTTP_CODE);curl_close($ch);
if($response===false){http_response_code(502);echo json_encode(['success'=>false,'message'=>$err]);exit;}
http_response_code($code ?: 200);echo $response;
