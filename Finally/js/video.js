var pieces = [
    "videogame/vid1.png","videogame/vid2.png","videogame/vid3.png","videogame/vid4.png","videogame/vid5.png","videogame/vid6.png"
    ];
//图片路径数组
var piecesx = [0,360,720,0,360,720];
var piecesy = [0,0,0,280,280,280];	
//图片位置数组
var v;
//存储视频元素
var doingjigsaw = false;
//标记拼图游戏是否正在进行。
var firstpkel; 
//假设数组的第一个元素位于左上角。
var bodyel;
var formel;
var nums = pieces.length;
var pieceelements = [];
var questionfel;
  // 获取按钮元素
  var button = document.getElementById('myButton');

  //启动函数s
  function init(){
      bodyelement = document.getElementById("body");
      v = document.getElementById("dance");
      setupgame();
      bodyel = document.getElementById("body");
      formel = document.getElementById("questionform");
      setupjigsaw();
      // 为按钮添加点击事件监听器



  button.addEventListener('click', function() {
    // 点击按钮时跳转到index.html
    window.location.href = 'main.html';
});
}


//创建拼图图片元素，并将它们添加到页面中
  function setupgame() {
      var i;
      var x;
      var y;
      var uniqueid;
      var s;
      
      for(i=0;i<nums;i++) {
          
          uniqueid = "a"+String(i);
          s = document.createElement('piece');
          s.innerHTML = (
            "<img src='"+pieces[i]+"' id='"+uniqueid+"'/>");
          document.body.appendChild(s);	  
          thingelem = document.getElementById(uniqueid);
          x = piecesx[i] +100;
          y = piecesy[i] + 100;
          thingelem.style.top = String(y)+"px";
          thingelem.style.left = String(x)+"px";
          pieceelements.push(thingelem);
          
      }
      firstpkel = document.getElementById("a0");
      questionfel = document.getElementById("questionform");
      questionfel.style.left = "50px";
      questionfel.style.top = "800px";
      questionfel.feedback.value = "  ";
      
  }

  //当拼图完成或用户想要结束拼图时调用。
    /**
   * 结束拼图游戏
   * @returns {boolean} 返回false以防止默认行为
   */
  function endjigsaw() {
      // 获取全屏的div元素
      var df;
      // 如果拼图游戏正在进行
      if (doingjigsaw) {
          // 设置拼图游戏为未进行状态
          doingjigsaw = false;
          // 清除鼠标按下事件处理函数
          d.onmousedown = "";
          // 清除鼠标移动事件处理函数
          d.onmousemove = "";
          // 清除鼠标释放事件处理函数
          d.onmouseup = "";
          // 获取全屏的div元素
          df = document.getElementById("fullpage");
          // 从页面中移除全屏的div元素
          bodyel.removeChild(df);
          // 暂停视频播放
          v.pause();
          // 隐藏视频元素
          v.style.display = "none";
      }
      // 重新设置拼图游戏的初始状态
      setupjigsaw();
      // 返回false以防止默认行为
      return false;
  }

  
  /**
   * 检查每个拼图图片的位置是否接近其目标位置。
   * 如果所有拼图图片都在目标位置附近，则显示完成消息并播放视频。
   * 如果有任何拼图图片不在目标位置附近，则显示继续工作消息。
   */
  function checkpositions() {
      var i;
      var x;
      var y;
      // 设置位置公差
      var tolerance = 50;
      // 存储每个拼图图片的X和Y偏移量
      var deltax = [];
      var deltay = [];
      var delx;
      var dely;
      // 遍历所有拼图图片元素
      for (i=0;i<nums;i++) {  
          // 获取当前拼图图片的X和Y位置
          x = pieceelements[i].style.left;
          y = pieceelements[i].style.top;
          // 去除位置字符串中的"px"单位
          x = x.substr(0,x.length-2); 
          y = y.substr(0,y.length-2);
          // 将位置字符串转换为数字
          x = Number(x);
          y = Number(y);
          // 计算当前拼图图片的X和Y偏移量
          delx = x - piecesx[i];
          dely = y - piecesy[i];
          // 将偏移量添加到数组中
          deltax.push(delx);
          deltay.push(dely);
      }
      // 计算X和Y偏移量的平均值
      var averagex = doaverage(deltax);
      var averagey = doaverage(deltay);
      // 检查是否有任何增量（x或y）大于平均值的公差
      for (i=0;i<nums;i++) {
          if ((Math.abs(averagex - deltax[i])>tolerance) || (Math.abs(averagey-deltay[i])>tolerance)) {
              break;
          }
      }
      // 如果有任何拼图图片不在目标位置附近
      if (i<nums) {
          // 设置反馈消息为"Keep working."
          questionfel.feedback.value = "继续努力";
      }
      else {
          // 设置反馈消息为"GOOD!"
          questionfel.feedback.value = "非常棒";
          // 隐藏所有拼图图片
          for (i=0;i<nums;i++) {
              pieceelements[i].style.display = "none";
          }
          // 将视频的位置设置为第一个拼图图片的位置
          v.style.left = firstpkel.style.left;
          v.style.top = firstpkel.style.top;
          // 显示视频
          v.style.display="block";
          // 将视频的当前时间设置为0
          v.currentTime = 0;
          // 播放视频
          v.play();
      }
  }


  //计算数组的平均值。
  function doaverage(arr) {
      var sum;
      var i;
      var n = arr.length;
      sum = 0;
      for(i=0;i<n;i++) {
         sum += arr[i];
      }
      return (sum/n);
  }

   //设置拼图游戏的初始状态
  function setupjigsaw() {
      // 暂停视频播放
      v.pause();
      // 隐藏视频元素
      v.style.display = "none";
    // 设置拼图游戏正在进行
    doingjigsaw = true;
      
    var i;
    var x;
    var y;
    var thingelem;
      // 遍历所有拼图图片元素
      for (i=0;i<nums;i++) {  
          // 随机生成拼图图片的初始位置
          x = 400+Math.floor(Math.random()*800);
          y = 50+Math.floor(Math.random()*500);
          // 获取当前拼图图片元素
          thingelem = pieceelements[i];
          // 设置拼图图片的初始位置
          thingelem.style.top = String(y)+"px";
          thingelem.style.left = String(x)+"px";
          // 显示拼图图片
          thingelem.style.display = "inline";
       }
    // 绑定鼠标按下事件处理函数
    d.onmousedown = startdragging;
    // 绑定鼠标移动事件处理函数
    d.onmousemove = moving;
    // 绑定鼠标释放事件处理函数
    d.onmouseup = release;
    // 绑定触摸开始事件处理函数
    d.addEventListener("touchstart", touchHandler, true);
      // 绑定触摸移动事件处理函数
    d.addEventListener("touchmove", touchHandler, true);
      // 绑定触摸结束事件处理函数
    d.addEventListener("touchend", touchHandler, true);
      // 绑定触摸取消事件处理函数
    d.addEventListener("touchcancel", touchHandler, true); 
      
    // 创建一个全屏的div元素
    var df = document.createElement('div');
    // 设置div元素的id
    df.id = "fullpage";
    // 将div元素添加到页面中
    bodyel.appendChild(df);
  
      // 设置提交按钮的文本
      questionfel.submitbut.value = "刷新一下";
      // 设置反馈输入框的文本
      questionfel.feedback.value = "  ";
      // 设置表单的z-index属性
      formel.style.zIndex = 100;
  }


  //处理触摸事件，将其转换为鼠标事件
  function touchHandler(event)
  {
      var touches = event.changedTouches;
      if (touches.length>1) {
          return false;
      }
     var first = touches[0];
      var type = "";
           switch(event.type)
      {
          case "touchstart": type = "mousedown"; break;
          case "touchmove":  type="mousemove"; break;        
          case "touchend":   type="mouseup"; break;
          default: return;
      }
    var simulatedEvent = document.createEvent("MouseEvent");
      simulatedEvent.initMouseEvent(type, true, true, window, 1, 
                                first.screenX, first.screenY, 
                                first.clientX, first.clientY, false, 
                                false, false, false, 0, null);
      first.target.dispatchEvent(simulatedEvent);
      event.preventDefault();
  }
  var d = document;
  var ie= d.all;
  var mouseDown = false;
  var adjustX;
  var adjustY;
  var movingobj;
  
  //当鼠标释放时，检查拼图位置
  function release(e){
      mouseDown = false;
      checkpositions();
  };
   
  // 当鼠标按下时，确定哪个拼图图片被选中，并设置其为可移动状态。
  function startdragging(e) {
      var o;
      var j;
      var i;
      // 获取鼠标当前的X坐标
      var curX = ie ? e.clientX + d.body.scrollLeft : e.pageX;
      // 获取鼠标当前的Y坐标
      var curY = ie ? e.clientY + d.body.scrollTop : e.pageY;
      // 遍历所有拼图图片元素，确定鼠标当前位置下的拼图图片
      for (i = 0; i < nums; i++) {
          j = pieceelements[i];
          o = offset(j);
          // 检查鼠标是否在当前拼图图片的范围内
          if (curX >= o.x && curX <= o.x + j.width && curY >= o.y && curY <= o.y + j.height) {
              break;
          }
      }
      // 如果找到了被选中的拼图图片
      if (i < nums) {
          // 设置当前被选中的拼图图片为可移动状态
          movingobj = pieceelements[i];
          // 计算鼠标点击位置相对于拼图图片左上角的偏移量
          adjustX = curX - o.x;
          adjustY = curY - o.y;
          // 标记鼠标已经按下
          mouseDown = true;
      }
  };

   
  //当鼠标移动时，移动被选中的拼图图片。
  function moving(e)
  {
      if (!mouseDown) return;
   
      if (ie)
          draw(e.clientX+d.body.scrollLeft, e.clientY+d.body.scrollTop);
      else
          draw(e.pageX, e.pageY);
      //msg.innerHTML="moving";
  };
   
  //绘制被选中的拼图图片到新位置
  function draw(x, y)
  {
      var js = movingobj.style;
      js.left = (x - adjustX) + "px";
      js.top  = (y - adjustY) + "px";
  }
   
  //计算元素相对于页面的位置。
  function offset(obj)
  {
      var left = 0;
      var top  = 0;
      if (obj.offsetParent)
          do
          {
              left += obj.offsetLeft;
              top  += obj.offsetTop;
          } while (obj = obj.offsetParent);
      return {x: left, y: top};
  }
   
  