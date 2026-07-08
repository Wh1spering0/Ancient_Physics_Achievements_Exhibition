<?php
header("Content-Type: text/html;charset=utf-8");
$conn = mysqli_connect('localhost', 'root', '', 'user');
if ($conn->connect_error) {
    die("连接失败: ". $conn->connect_error);
}
$username = $_POST['register-username'];
$password = $_POST['register-password'];
$email = $_POST['register-email'];
//使用正则表达式验证密码
$passwordPattern = "/^[a-zA-Z0-9]{1,16}$/";
if (!preg_match($passwordPattern, $password)){
    echo json_encode(array('success' => false));
    echo "<script>alert('密码不符合要求，应为 16 位以下的字母或数字');
    window.location.href = 'AncientPhysics.html';
    </script>";
    exit;
}
//使用正则表达式验证邮箱
$emailPattern = "/^\d{10}@(qq|163)\.com$/";
if (!preg_match($emailPattern, $email)){
    echo json_encode(array('success' => false));
    echo "<script>alert('邮箱不符合要求，应为 10 位数字+@qq.com 或者 10 位数字+@163.com');
    window.location.href = 'AncientPhysics.html';
    </script>";
    exit;
}
//使用哈希值对密码加密
$hashedPassword = password_hash($password, PASSWORD_DEFAULT);
//检查用户名是否已存在
$checkUsernameSql = "SELECT * FROM users WHERE username = '$username'";
$usernameResult = $conn->query($checkUsernameSql);
if ($usernameResult->num_rows > 0){
    echo json_encode(array('success' => false));
    echo "<script>alert('用户名已存在');
    window.location.href = 'AncientPhysics.html';
    </script>";
} 
else{
    //检查邮箱是否已存在
    $checkEmailSql = "SELECT * FROM users WHERE email = '$email'";
    $emailResult = $conn->query($checkEmailSql);
    if ($emailResult->num_rows > 0){
        echo json_encode(array('success' => false));
        echo "<script>alert('邮箱已存在');
        window.location.href = 'AncientPhysics.html';
        </script>";
    } 
    else{
        //如果用户名和邮箱都不存在，则插入新用户数据
        $sql = "INSERT INTO users (username, password, email) VALUES ('$username', '$hashedPassword', '$email')";
        if ($conn->query($sql) === TRUE){
            echo json_encode(array('success' => true));
            echo "<script>alert('注册成功');
            window.location.href = 'AncientPhysics.html';
            </script>";
        } 
        else{
            echo json_encode(array('success' => false,'message' => $conn->error));
        }
    }
}
$conn->close();
?>