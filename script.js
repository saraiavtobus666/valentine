// =============================
// Элементы
// =============================

const startButton = document.getElementById("startButton");
const music = document.getElementById("music");
const message = document.querySelector(".message");
const gallery = document.querySelector(".gallery");
const love = document.querySelector(".love");
const typingText = document.getElementById("typingText");
const hearts = document.getElementById("hearts");

// =============================
// Текст письма
// =============================

const text = `

РЫЖАЯ ДЕВКА ❤️

Спасибо тебе за каждый день.

За каждую улыбку.

За каждый разговор.

За каждый момент.



Я очень тебя люблю.



❤️

`;

let index = 0;

// =============================
// Печать текста
// =============================

function typeText(){

if(index < text.length){

typingText.innerHTML += text.charAt(index);

index++;

setTimeout(typeText,40);

}

}

// =============================
// Кнопка "Открыть"
// =============================

startButton.addEventListener("click",()=>{

music.play();

message.classList.remove("hidden");

gallery.classList.remove("hidden");

love.classList.remove("hidden");

startButton.style.display="none";

typeText();

});

// =============================
// Сердечки
// =============================

function createHeart(){

const heart=document.createElement("div");

heart.innerHTML="❤";

heart.style.position="absolute";

heart.style.left=Math.random()*100+"vw";

heart.style.top="-30px";

heart.style.fontSize=(15+Math.random()*35)+"px";

heart.style.opacity=Math.random();

heart.style.color="#ff4f8b";

heart.style.animation=`fall ${5+Math.random()*6}s linear`;

hearts.appendChild(heart);

setTimeout(()=>{

heart.remove();

},11000);

}

setInterval(createHeart,250);

// =============================
// Анимация падения
// =============================

const style=document.createElement("style");

style.innerHTML=`

@keyframes fall{

0%{

transform:translateY(-50px) rotate(0deg);

}

100%{

transform:translateY(120vh) rotate(360deg);

}

}

`;

document.head.appendChild(style);

// =============================
// Увеличение фото
// =============================

document.querySelectorAll(".slider img").forEach(img=>{

img.addEventListener("click",()=>{

const overlay=document.createElement("div");

overlay.style.position="fixed";

overlay.style.left="0";

overlay.style.top="0";

overlay.style.width="100%";

overlay.style.height="100%";

overlay.style.background="rgba(0,0,0,.85)";

overlay.style.display="flex";

overlay.style.justifyContent="center";

overlay.style.alignItems="center";

overlay.style.zIndex="9999";

const image=document.createElement("img");

image.src=img.src;

image.style.maxWidth="90%";

image.style.maxHeight="90%";

image.style.borderRadius="20px";

overlay.appendChild(image);

overlay.onclick=()=>overlay.remove();

document.body.appendChild(overlay);

});

});
// =============================
// ЗВЁЗДЫ
// =============================

const stars=document.getElementById("stars");

function createStar(){

const star=document.createElement("div");

star.className="star";

const size=Math.random()*4+2;

star.style.width=size+"px";

star.style.height=size+"px";

star.style.left=Math.random()*100+"vw";

star.style.top=Math.random()*100+"vh";

star.style.animationDuration=(1+Math.random()*3)+"s";

stars.appendChild(star);

}

for(let i=0;i<150;i++){

createStar();

}

// =============================
// ЛЕПЕСТКИ
// =============================

const petals=document.getElementById("petals");

function createPetal(){

const petal=document.createElement("div");

petal.className="petal";

petal.innerHTML="🌸";

petal.style.left=Math.random()*100+"vw";

petal.style.animationDuration=(6+Math.random()*5)+"s";

petals.appendChild(petal);

setTimeout(()=>{

petal.remove();

},12000);

}

setInterval(createPetal,700);