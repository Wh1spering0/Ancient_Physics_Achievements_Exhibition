<?php
header("Content-Type: text/html;charset=utf-8");
$conn = mysqli_connect('localhost', 'root', '', 'user');
if ($conn->connect_error){
    die("连接失败: ". $conn->connect_error);
}
//获取要删除的用户名
$username = $_POST['username'];
//删除用户信息
$sql = "DELETE FROM users WHERE username = '$username'";
if ($conn->query($sql) === TRUE){
    echo "用户删除成功";
} 
else{
    echo "用户删除失败 ". $conn->error;
}
$conn->close();
?>