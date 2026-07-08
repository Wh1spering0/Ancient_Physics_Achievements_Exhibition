<?php
header("Content-Type: text/html;charset=utf-8");
$conn = mysqli_connect('localhost', 'root', '', 'user');
if ($conn->connect_error){
    die("连接失败: ". $conn->connect_error);
}
//获取用户名、评论内容和评论时间
$username = $_POST['username'];
$comment_text = $_POST['comment_text'];
$comment_time = $_POST['comment_time'];
//对输入数据进行简单的验证和处理
if (empty($username) || empty($comment_text)){
    echo "用户名或评论内容不能为空";
    exit;
}

//对评论内容进行HTML转义
$comment_text = htmlspecialchars($comment_text);
$username = htmlspecialchars($username);

// 准备SQL语句，使用预处理语句防止SQL注入
$stmt = $conn->prepare("INSERT INTO comments1 (username, comment_text, comment_time) VALUES (?,?,?)");
$stmt->bind_param("sss", $username, $comment_text, $comment_time);
if ($stmt->execute()){
    echo "评论发布成功";
} 
else {
    echo "评论发布失败: ". $stmt->error;
}
$stmt->close();
$conn->close();
?>