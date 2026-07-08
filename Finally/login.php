<?php
header("Content-Type: text/html;charset=utf-8");
$conn = mysqli_connect('localhost', 'root', '', 'user');
if(!$conn){
    die("数据库连接失败: ". mysqli_connect_error());
}
mysqli_set_charset($conn, 'utf8');
$username = $_POST['login-username'];
$password = $_POST['login-password'];
//先查询数据库中是否存在该用户名对应的记录
$checkUsernameSql = "SELECT * FROM users WHERE username = '$username'";
$result = $conn->query($checkUsernameSql);
if($result->num_rows > 0){
    $row = $result->fetch_assoc();
    $storedHashedPassword = $row['password'];
    //使用password_verify函数验证输入的密码与数据库中存储的哈希密码是否匹配
    if(password_verify($password, $storedHashedPassword)){
    echo json_encode(array('success' => true));
    // 存储用户名到 localStorage
    echo "<script>localStorage.setItem('currentUserName', '$username');
    alert('登录成功');
    window.location.href = 'index.html';
    </script>";
} 
    else{
        echo json_encode(array('success' => false));
        echo "<script>alert('密码错误');
        window.location.href = 'AncientPhysics.html';
        </script>";
    }
} 
else{
    echo json_encode(array('success' => false));
    echo "<script>alert('用户名不存在');
    window.location.href = 'AncientPhysics.html';
    </script>";
}
$conn->close();
?>