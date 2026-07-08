<?php
header("Content-Type: text/html;charset=utf-8");
$conn = mysqli_connect('localhost', 'root', '', 'administrator');
if ($conn->connect_error){
    die("Connection failed: ". $conn->connect_error);
}
//查询管理员信息
$sql = "SELECT admin_username, admin_email, bio FROM admin WHERE admin_username = 'whispering'";
$result = $conn->query($sql);
if ($result->num_rows > 0){
    // 输出数据
    $row = $result->fetch_assoc();
    $admin_info = array(
        'admin_username' => $row["admin_username"],
        'admin_email' => $row["admin_email"],
        'bio' => $row["bio"]
    );
    echo json_encode($admin_info);
} 
else{
    echo json_encode(array());
}
$conn->close();
?>