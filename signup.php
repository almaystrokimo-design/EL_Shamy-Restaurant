<?php

$name = $_POST['name'] ?? '';
$email = $_POST['email'] ?? '';
$username = $_POST['username'] ?? '';
$password = $_POST['password'] ?? '';
$confirm = $_POST['confirm'] ?? '';

// Bonus system بسيط
$bonus = 0;

// التحقق من البيانات
if (!empty($name) && !empty($email) && !empty($username) && !empty($password)) {
    $bonus = 10;
}

// تأكيد الباسورد
if ($password !== $confirm) {
    echo "
    <h2 style='color:red;text-align:center;'>Passwords do not match ❌</h2>
    <div style='text-align:center;'>
        <a href='Sign up.html'>Go Back</a>
    </div>
    ";
    exit;
}

?>

<!doctype html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Success</title>
</head>

<body style="
    margin:0;
    height:100vh;
    display:flex;
    justify-content:center;
    align-items:center;
    background:linear-gradient(135deg,#000,#db8a10);
    font-family:Arial;
">

<div style="
    background:white;
    padding:25px;
    border-radius:12px;
    text-align:center;
    box-shadow:0 10px 25px rgba(0,0,0,0.3);
">

    <h2>✅ Account Created Successfully</h2>

    <p><b>Name:</b> <?php echo $name; ?></p>
    <p><b>Email:</b> <?php echo $email; ?></p>
    <p><b>Username:</b> <?php echo $username; ?></p>

    <p style="color:green;"><b>Bonus Points:</b> <?php echo $bonus; ?> 🎉</p>

    <br>

    <a href="Sign up.html">Create Another Account</a>

</div>

</body>
</html>