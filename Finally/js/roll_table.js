// 首页滚动列表
function rollTable() {
    const panels = document.querySelectorAll('.panel');
    const ajaxContent = document.getElementById('ajax-content');

    panels.forEach(panel => {
        panel.addEventListener('click', () => {
            removeActiveClasses();
            panel.classList.add('active');
            // 模拟 AJAX 调用，获取数据
            fetchData(panel);
        });
    });

    function removeActiveClasses() {
        panels.forEach(panel => {
            panel.classList.remove('active');
        });
    }

    // 模拟 AJAX 调用
    function fetchData(panel) {
        // 创建一个新的 XMLHttpRequest 对象
        var xhr = new XMLHttpRequest();
        xhr.open('GET', `data/${panel.children[0].textContent}.json`, true); // 假设数据存储在 data 目录下的 JSON 文件中

        xhr.onreadystatechange = function () {
            if (xhr.readyState == 4 && xhr.status == 200) {
                // 请求成功，更新页面内容
                ajaxContent.innerHTML = xhr.responseText;
            }
        };

        xhr.send();
    }
}

// 启动函数
function init() {
    window.onload = rollTable;
}
init();