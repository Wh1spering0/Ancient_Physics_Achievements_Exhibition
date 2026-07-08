<?php
header("Content-Type: text/html;charset=utf-8");
$conn = mysqli_connect('localhost', 'root', '', 'user');
if ($conn->connect_error){
    die("连接失败: ". $conn->connect_error);
}
//获取要删除的评论的 ID
$comment_id = $_POST['comment_id'];
//准备SQL语句，使用预处理语句防止SQL注入
$stmt = $conn->prepare("DELETE FROM comments1 WHERE id =?");
$stmt->bind_param("i", $comment_id);
if ($stmt->execute()){
    echo "评论删除成功";
} 
else{
    echo "评论删除失败: ". $stmt->error;
}
$stmt->close();
$conn->close();
?>