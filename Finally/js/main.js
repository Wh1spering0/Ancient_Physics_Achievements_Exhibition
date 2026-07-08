// 获取音频元素
var audio = document.getElementById('audio');

// 尝试播放音乐，如果失败则捕获错误
function initAudio() {
    // 先尝试静音播放，以避免自动播放限制
    audio.muted = true;
    audio.play().then(() => {
        // 播放成功后取消静音
        audio.muted = false;
        audio.volume = 0.5; // 设置音量
    }).catch(e => {
        console.error('Error playing audio:', e);
    });
}

// 播放或暂停音乐的函数
function togglePlay() {
    if (audio.paused) {
        initAudio(); // 用户交互，尝试播放
    } else {
        audio.pause();
    }
}

// 当音乐播放结束时，重新开始播放
audio.onended = function() {
    audio.currentTime = 0;
    if (!audio.paused) {
        audio.play().catch(e => {
            console.error('Error playing audio:', e);
        });
    }
};

// 当页面加载时，检查是否有保存的音乐播放时间，并从该时间继续播放
window.onload = function() {
    // 在页面加载完成后，从 localStorage 中获取用户名并显示
    var username = localStorage.getItem('currentUserName');
    if (username) {
        var usernameDisplay = document.getElementById('username-display');
        usernameDisplay.innerHTML = '欢迎, ' + username;
    }


    var savedTime = sessionStorage.getItem('musicTime');
    if (savedTime) {
        audio.currentTime = parseFloat(savedTime);
    }
};

// 当音乐播放时，更新sessionStorage中的时间戳
audio.ontimeupdate = function() {
    sessionStorage.setItem('musicTime', audio.currentTime);
};

// 当页面卸载时，保存当前播放时间
window.onunload = function() {
    sessionStorage.setItem('musicTime', audio.currentTime);
};
