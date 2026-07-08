<?php
header("Content-Type: text/html;charset=utf-8");
$conn = mysqli_connect('localhost', 'root', '', 'user');
if ($conn->connect_error){
    die("Connection failed: ". $conn->connect_error);
}
$sql = "SELECT username, password, email FROM users";
$result = $conn->query($sql);
$user_info = array();
if ($result->num_rows > 0){
    while($row = $result->fetch_assoc()){
        $user_info[] = array(
            'username' => $row["username"],
            'password' => $row["password"],
            'email' => $row["email"]
        );
    }
}
echo json_encode($user_info);
$conn->close();
?>