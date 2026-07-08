<?php
header("Content-Type: text/html;charset=utf-8");
$conn = mysqli_connect('localhost', 'root', '', 'user');
if ($conn->connect_error){
    die("连接失败: ". $conn->connect_error);
}
//获取要重置密码的用户名
$username = $_POST['username'];
//重置密码
$newPassword = '000000000';
$hashedPassword = password_hash($newPassword, PASSWORD_DEFAULT);
//使用预处理语句重置密码
$sql = "UPDATE users SET password =? WHERE username =?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("ss", $hashedPassword, $username);
if ($stmt->execute()){
    echo "密码重置成功";
} 
else{
    echo "密码重置失败 ". $conn->error;
}
$stmt->close();
$conn->close();
?>