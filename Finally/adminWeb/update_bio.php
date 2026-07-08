<?php
header("Content-Type: text/html;charset=utf-8");
$conn = mysqli_connect('localhost', 'root', '', 'administrator');
if ($conn->connect_error){
    die("连接失败: ". $conn->connect_error);
}
//获取提交的简介
$bio = $_POST['bio'];
//更新简介
$sql = "UPDATE admin SET bio = '$bio' WHERE admin_username = 'whispering'";
if ($conn->query($sql) === TRUE){
    echo "简介修改成功";
} 
else{
    echo "简介修改失败 ". $conn->error;
}

$conn->close();
?>