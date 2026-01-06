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

$stmt = $pdo->query("SELECT event_key, available_tickets FROM events");
$events = $stmt->fetchAll(PDO::FETCH_ASSOC);

echo json_encode($events);