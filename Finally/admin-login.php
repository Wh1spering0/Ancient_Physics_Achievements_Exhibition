<?php
header("Content-Type: text/html;charset=utf-8");
$conn = mysqli_connect('localhost', 'root', '', 'administrator');
if ($conn->connect_error){
    die("连接失败: ". $conn->connect_error);
}
//获取从HTML表单提交过来的用户名和密码
$admin_username = $_POST['admin-login-username'];
$admin_password = $_POST['admin-login-password'];
//编写SQL查询语句，从admin_users表中查找匹配的用户名和密码记录
$sql = "SELECT * FROM admin WHERE admin_username = '$admin_username' AND admin_password = '$admin_password'";
$result = $conn->query($sql);
if ($result->num_rows > 0){
    echo "<script>alert('登录成功');
        window.location.href = './adminWeb/administrator.html';
        </script>";
} 
else{
    echo "<script>alert('用户名或密码错误');
        window.location.href = 'AncientPhysics.html';
        </script>";
}
$conn->close();
?>