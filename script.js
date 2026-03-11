// ----------------- Счётчик дней -----------------
function startLoveTimer(){
  var startDate = new Date("Feb 8, 2026 00:00:00").getTime();
  setInterval(function(){
    var now = new Date().getTime();
    var distance = now - startDate;
    var days = Math.floor(distance / (1000 * 60 * 60 * 24));
    var hours = Math.floor((distance % (1000*60*60*24))/(1000*60*60));
    var minutes = Math.floor((distance % (1000*60*60))/(1000*60));
    var timer = document.getElementById("loveTimer");
    if(timer){
      timer.innerHTML = days+" дней "+hours+" часов "+minutes+" минут";
    }
  },1000);
}

// ----------------- Мини-игра -----------------
let score = 0;
function createHeart(){
  let heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML="❤️";
  heart.style.left=Math.random()*window.innerWidth+"px";
  heart.style.top="-50px";
  document.body.appendChild(heart);
  let fall=setInterval(function(){
    heart.style.top=(heart.offsetTop+5)+"px";
    if(heart.offsetTop>window.innerHeight){
      heart.remove();
      clearInterval(fall);
    }
  },30);
  heart.onclick=function(){
    score++;
    let scoreText=document.getElementById("score");
    if(scoreText){
      scoreText.innerText="Сердец: "+score;
    }
    heart.remove();
    if(score==10){
      alert("❤️ Секрет разблокирован! Жаным ты лучшая ❤️");
    }
  }
}
function startGame(){
  setInterval(createHeart,800);
}

// ----------------- MATRIX EFFECT -----------------
var canvas = document.getElementById("matrix");
if(canvas){
  var ctx = canvas.getContext("2d");
  canvas.height = window.innerHeight;
  canvas.width = window.innerWidth;
  var letters = "0101010101ULDANA❤️";
  letters = letters.split("");
  var fontSize = 14;
  var columns = canvas.width/fontSize;
  var drops = [];
  for(var x = 0; x < columns; x++) drops[x] = 1;
  function draw(){
    ctx.fillStyle = "rgba(0,0,0,0.05)";
    ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle = "#00ff9f";
    ctx.font = fontSize+"px monospace";
    for(var i = 0; i < drops.length; i++){
      var text = letters[Math.floor(Math.random()*letters.length)];
      ctx.fillText(text,i*fontSize,drops[i]*fontSize);
      if(drops[i]*fontSize > canvas.height && Math.random()>0.975) drops[i] = 0;
      drops[i]++;
    }
  }
  setInterval(draw,33);
}

// ----------------- Финальная анимация -----------------
function finalAccessAnimation(){
  let accessDiv = document.createElement("div");
  accessDiv.style.position="fixed";
  accessDiv.style.top="40%";
  accessDiv.style.width="100%";
  accessDiv.style.color="#ff4d6d";
  accessDiv.style.fontSize="40px";
  accessDiv.style.textAlign="center";
  accessDiv.innerText="ACCESSING ULDANA'S HEART...";
  document.body.appendChild(accessDiv);

  setTimeout(function(){
    accessDiv.innerText="ACCESS GRANTED ❤️";
  }, 3000);

  // скрыть надпись через 6 секунд
  setTimeout(function(){
    accessDiv.remove();
  }, 6000);
}