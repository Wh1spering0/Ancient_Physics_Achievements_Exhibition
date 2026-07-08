document.addEventListener('DOMContentLoaded', function (){
    //使用AJAX请求获取PHP页面返回的包含管理员信息的数据
    var xhrGetAdminInfo = new XMLHttpRequest();
    xhrGetAdminInfo.open('GET', 'load_admin_info.php', true); 
    xhrGetAdminInfo.onreadystatechange = function (){
        if (xhrGetAdminInfo.readyState === 4 && xhrGetAdminInfo.status === 200){
            var adminInfo = JSON.parse(xhrGetAdminInfo.responseText);
            var username = adminInfo.admin_username; 
            var usernameDisplay = document.getElementById('username-display');
            usernameDisplay.innerHTML = '欢迎管理员, ' + username;
            //给发布按钮添加点击事件
            document.getElementById('send').addEventListener('click', function (){
                var commentText = document.getElementById('area').value;
                var currentTime = new Date().toLocaleString(); 
                var xhr = new XMLHttpRequest();
                xhr.open('POST', 'post_comment.php', true);
                xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
                xhr.onreadystatechange = function (){
                    if (xhr.readyState === 4 && xhr.status === 200){
                        console.log(xhr.responseText);
                        document.getElementById('area').value = '';
                        loadComments();
                    }
                };
                //将用户名、评论内容和评论时间作为参数发送到PHP文件
                xhr.send('username=' + encodeURIComponent(username) + '&comment_text=' + encodeURIComponent(commentText) + '&comment_time=' + encodeURIComponent(currentTime));
            });

            //加载评论列表的函数
            function loadComments(){
                var xhr = new XMLHttpRequest();
                xhr.open('GET', 'get_comments.php', true);
                xhr.onreadystatechange = function (){
                    if (xhr.readyState === 4 && xhr.status === 200){
                        var comments = JSON.parse(xhr.responseText);
                        var commentList = document.getElementById('comment-list');
                        commentList.innerHTML = '';
                        for (var i = 0; i < comments.length; i++){
                            var comment = comments[i];
                            var commentItem = document.createElement('li');
                            var commentContent = document.createElement('div');
                            commentContent.className = 'comment-content';
                            commentContent.innerHTML = '<strong>' + comment.username + '</strong> ：<span>' + comment.comment_text + '</span>';
                            var commentTime = document.createElement('div');
                            commentTime.className = 'comment-time';
                            commentTime.textContent = comment.comment_time;

                            commentItem.appendChild(commentContent);
                            commentItem.appendChild(commentTime);
                            commentList.appendChild(commentItem);
                        }

                    }
                };
                xhr.send();
            }
            window.onload = function (){
                loadComments();
            };
        }
    };
    xhrGetAdminInfo.send();
});