<?php
header("Content-Type: text/html;charset=utf-8");
$conn = mysqli_connect('localhost', 'root', '', 'user');
if ($conn->connect_error) {
    die("连接失败: ". $conn->connect_error);
}
//查询评论信息，包括评论时间
$sql = "SELECT username, comment_text, comment_time FROM comments1";
$result = $conn->query($sql);
if ($result->num_rows > 0){
    $comments = array();
    while($row = $result->fetch_assoc()){
        $comments[] = $row;
    }
    echo json_encode($comments);
} 
else{
    echo json_encode(array());
}
$conn->close();
?>