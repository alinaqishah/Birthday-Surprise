// ==============================
// ELEMENTS
// ==============================

const screens = document.querySelectorAll(".screen");

const loader = document.getElementById("loader");

const startBtn = document.getElementById("startBtn");

const introNext = document.getElementById("introNext");

const letterBtn = document.getElementById("letterBtn");

const cakeBtn = document.getElementById("cakeBtn");

const blowBtn = document.getElementById("blowBtn");

const replayBtn = document.getElementById("replayBtn");

const giftBox = document.getElementById("giftBox");

const typingText = document.getElementById("typingText");

const birthdayName = document.getElementById("birthdayName");

const finalFriendName = document.getElementById("finalFriendName");

const yourName = document.getElementById("yourName");

const friendName = document.getElementById("friendName");

const music = document.getElementById("bgMusic");

const musicBtn = document.getElementById("musicBtn");

let musicPlaying = false;

// ==============================
// LOADER
// ==============================

window.addEventListener("load", () => {

setTimeout(() => {

loader.style.opacity = "0";

setTimeout(() => {

loader.style.display = "none";

},800);

},2500);

});

// ==============================
// SCREEN CHANGE
// ==============================

function showScreen(id){

screens.forEach(screen=>{

screen.classList.remove("active");

});

document.getElementById(id).classList.add("active");

}

// ==============================
// TYPING EFFECT
// ==============================

function typeText(text){

typingText.innerHTML="";

let i=0;

const timer=setInterval(()=>{

typingText.innerHTML+=text.charAt(i);

i++;

if(i>=text.length){

clearInterval(timer);

}

},60);

}

// ==============================
// START BUTTON
// ==============================

startBtn.onclick=()=>{

const name=friendName.value.trim();

if(name===""){

alert("Please enter birthday person's name.");

return;

}

birthdayName.innerHTML=name;

finalFriendName.innerHTML=name;

typeText("Happy Birthday "+name+" ❤️");

showScreen("intro");

};

// ==============================
// INTRO
// ==============================

introNext.onclick=()=>{

showScreen("giftPage");

};// ==============================
// GIFT OPEN
// ==============================

giftBox.onclick = () => {

    giftBox.classList.add("open");

    setTimeout(() => {

        showScreen("surprisePage");

    },1200);

};

// ==============================
// LETTER
// ==============================

letterBtn.onclick = () => {

    showScreen("letterPage");

};

// ==============================
// CAKE PAGE
// ==============================

cakeBtn.onclick = () => {

    showScreen("cakePage");

};

// ==============================
// MUSIC
// ==============================

musicBtn.onclick = () => {

    if(musicPlaying){

        music.pause();

        musicBtn.innerHTML="🔇";

        musicPlaying=false;

    }else{

        music.play();

        musicBtn.innerHTML="🔊";

        musicPlaying=true;

    }

};

// ==============================
// HEARTS
// ==============================

const hearts=document.getElementById("hearts");

function createHeart(){

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"%";

heart.style.animationDuration=(5+Math.random()*4)+"s";

heart.style.fontSize=(15+Math.random()*25)+"px";

hearts.appendChild(heart);

setTimeout(()=>{

heart.remove();

},9000);

}

setInterval(createHeart,500);

// ==============================
// STARS
// ==============================

const stars=document.getElementById("stars");

for(let i=0;i<80;i++){

const star=document.createElement("div");

star.className="star";

star.style.left=Math.random()*100+"%";

star.style.top=Math.random()*100+"%";

let s=Math.random()*3+1;

star.style.width=s+"px";

star.style.height=s+"px";

star.style.animationDelay=Math.random()*3+"s";

stars.appendChild(star);

}

// ==============================
// SPARKLES
// ==============================

const sparkles=document.getElementById("sparkles");

function createSpark(){

const spark=document.createElement("div");

spark.className="spark";

spark.innerHTML="✨";

spark.style.left=Math.random()*100+"%";

spark.style.bottom="-20px";

spark.style.animationDuration=(4+Math.random()*4)+"s";

sparkles.appendChild(spark);

setTimeout(()=>{

spark.remove();

},7000);

}

setInterval(createSpark,900);

// ==============================
// CANDLE
// ==============================

const flame=document.getElementById("flame");

blowBtn.onclick=()=>{

flame.classList.add("off");

createConfetti();

setTimeout(()=>{

showScreen("finalPage");

},1800);

};

// ==============================
// CONFETTI
// ==============================

const container=document.getElementById("confetti-container");

function createConfetti(){

const colors=[

"#ff3d8d",

"#ffd93d",

"#00e5ff",

"#7b5cff",

"#4caf50",

"#ffffff"

];

for(let i=0;i<180;i++){

const conf=document.createElement("div");

conf.className="confetti";

conf.style.left=Math.random()*100+"%";

conf.style.background=colors[Math.floor(Math.random()*colors.length)];

conf.style.animationDuration=(3+Math.random()*3)+"s";

container.appendChild(conf);

setTimeout(()=>{

conf.remove();

},6000);

}

}

// ==============================
// REPLAY
// ==============================

replayBtn.onclick=()=>{

location.reload();

};

// ==============================
// END
// ==============================