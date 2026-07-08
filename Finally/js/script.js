function openTab(tabName){
    //获取整个内容展示区域，先隐藏它
    var mainContent = document.getElementById('main-content');
    mainContent.style.display = "none";
    //先移除所有tabcontent的active类和隐藏它们
    var tabcontents = document.getElementsByClassName("tabcontent");
    for (var i = 0; i < tabcontents.length; i++){
        tabcontents[i].classList.remove('active');
        tabcontents[i].style.display = "none";
    }
    //再移除所有tablink的active类
    var tablinks = document.getElementsByClassName("tablink");
    for (var j = 0; j < tablinks.length; j++){
        tablinks[j].classList.remove('active');
    }
    //显示当前点击的tabcontent并给对应的tablink添加active类
    document.getElementById(tabName).classList.add('active');
    document.getElementById(tabName).style.display = "block";
    document.querySelector('.tablink[onclick="openTab(\'' + tabName + '\')"]').classList.add('active');
    //显示整个内容展示区域
    mainContent.style.display = "block";
}

function openUserTab(userTabName){
    //先移除所有sub-tabcontent的active类和隐藏它们
    var subTabcontents = document.getElementsByClassName("sub-tabcontent");
    for (var i = 0; i < subTabcontents.length; i++){
        subTabcontents[i].classList.remove('active');
        subTabcontents[i].style.display = "none";
    }
    //再移除所有user-tablink的active类
    var userTablinks = document.getElementsByClassName("user-tablink");
    for (var j = 0; j < userTablinks.length; j++){
        userTablinks[j].classList.remove('active');
    }
    //显示当前点击的sub-tabcontent并给对应的user-tablink添加active类
    document.getElementById(userTabName).classList.add('active');
    document.getElementById(userTabName).style.display = "block";
    document.querySelector('.user-tablink[onclick="openUserTab(\'' + userTabName + '\')"]').classList.add('active');
}