<!--
Group Number: 03
Team Members:
- Eyad Ahmed Seif    (223103525)
- Ali Shaaban        (223105443)
- Abdelrahman Khaled (223102298)
- Mazen Elkraf       (23106226) 
-->

<?php
require 'db.php';

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
  http_response_code(405);
  exit;
}

$fullname = $_POST['fullname'];
$email    = $_POST['email'];
$phone    = $_POST['phone'];
$event    = $_POST['event'];
$tickets  = (int)$_POST['tickets'];
$notes    = $_POST['notes'] ?? '';

/* Check available tickets */
$stmt = $pdo->prepare("SELECT available_tickets FROM events WHERE event_key=?");
$stmt->execute([$event]);
$row = $stmt->fetch();

if (!$row || $row['available_tickets'] < $tickets) {
  http_response_code(400);
  echo "Not enough tickets";
  exit;
}

/* Save registration */
$stmt = $pdo->prepare("
  INSERT INTO registrations (fullname, email, phone, event_key, tickets, notes)
  VALUES (?, ?, ?, ?, ?, ?)
");
$stmt->execute([$fullname, $email, $phone, $event, $tickets, $notes]);

/* Update tickets */
$stmt = $pdo->prepare("
  UPDATE events SET available_tickets = available_tickets - ?
  WHERE event_key = ?
");
$stmt->execute([$tickets, $event]);

/* Redirect to Thank You page */
header("Location: ../thank-you.html");
exit;