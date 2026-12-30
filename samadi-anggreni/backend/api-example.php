<?php
/**
 * ============================================================================
 * CONTOH BACKEND REST API PHP (Siap untuk Shared Hosting / cPanel)
 * Hubungkan ke tabel `rsvps` dari backend/schema.sql (MySQL/MariaDB).
 * ============================================================================
 */

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// Konfigurasi koneksi database MySQL Anda
$dbHost = 'localhost';
$dbName = 'wedding_db';
$dbUser = 'root';
$dbPass = '';

try {
    $pdo = new PDO(
        "mysql:host=$dbHost;dbname=$dbName;charset=utf8mb4",
        $dbUser,
        $dbPass,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Koneksi database gagal.']);
    exit;
}

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $stmt = $pdo->query('SELECT id, guest_code AS code, name, attendance, guests, message, created_at AS createdAt FROM rsvps ORDER BY created_at DESC');
    echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
    exit;
}

if ($method === 'POST') {
    $body = json_decode(file_get_contents('php://input'), true) ?? [];
    $name = trim($body['name'] ?? '');
    $message = trim($body['message'] ?? '');
    if ($name === '' || $message === '') {
        http_response_code(400);
        echo json_encode(['error' => 'Nama dan ucapan wajib diisi.']);
        exit;
    }
    $id = $body['id'] ?? ('rsvp-' . round(microtime(true) * 1000));
    $attendance = ($body['attendance'] ?? 'Hadir') === 'Tidak Hadir' ? 'Tidak Hadir' : 'Hadir';
    $guests = $attendance === 'Tidak Hadir' ? 0 : max(1, (int)($body['guests'] ?? 1));
    $code = trim($body['code'] ?? '');
    $createdAt = date('Y-m-d H:i:s');

    $stmt = $pdo->prepare('INSERT INTO rsvps (id, guest_code, name, attendance, guests, message, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)');
    $stmt->execute([$id, $code, $name, $attendance, $guests, $message, $createdAt]);

    http_response_code(201);
    echo json_encode([
        'id' => $id,
        'code' => $code,
        'name' => $name,
        'attendance' => $attendance,
        'guests' => $guests,
        'message' => $message,
        'createdAt' => gmdate('c')
    ]);
    exit;
}

if ($method === 'DELETE') {
    $path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
    $parts = explode('/', trim($path, '/'));
    $id = end($parts);
    // Tambahkan verifikasi token admin pada versi produksi!
    $stmt = $pdo->prepare('DELETE FROM rsvps WHERE id = ?');
    $stmt->execute([$id]);
    echo json_encode(['deleted' => true]);
    exit;
}

http_response_code(405);
echo json_encode(['error' => 'Method tidak didukung.']);
