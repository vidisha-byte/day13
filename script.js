let starsCollected = 0;

function startMission(){

document.querySelector(".rocket").style.bottom="75%";
document.querySelector(".rocket").style.left="70%";

setTimeout(showMission,2000);

}

function showMission(){

document.querySelector(".card").innerHTML=`

<h2>⭐ Collect 5 Stars</h2>

<p>Tap every star before reaching the Birthday Planet!</p>

<div id="game"></div>

<p id="score">Stars: 0 / 5</p>

`;

createStars();

}

function createStars(){

const game=document.getElementById("game");

for(let i=0;i<5;i++){

const star=document.createElement("div");

star.className="star";

star.innerHTML="⭐";

star.style.left=Math.random()*250+"px";
star.style.top=Math.random()*180+"px";

star.onclick=function(){

star.style.visibility="hidden";

starsCollected++;

document.getElementById("score").innerHTML=
"Stars: "+starsCollected+" / 5";

if(starsCollected===5){

setTimeout(reachPlanet,800);

}

};

game.appendChild(star);

}

}

function reachPlanet(){

document.querySelector(".card").innerHTML=`

<h1>🪐 Birthday Planet Reached</h1>

<p>

Mission Successful Captain! 🚀

You crossed space,

collected every star,

and reached the Birthday Planet.

✨💜

</p>

<button onclick="showWish()">

Land 🚀

</button>

`;

}

function showWish(){
    
spaceCelebration();

document.querySelector(".card").innerHTML=`

<h1>🎂 Happy Birthday Parth 💜</h1>

<p>

No matter how far the journey is...

You'll always shine brighter than every star.

🌌⭐

</p>

<button onclick="location.reload()">

Fly Again 🚀

</button>

`;

}
// =======================
// DAY 13 PART 4
// =======================

// Rocket Trail
setInterval(() => {

    const trail = document.createElement("div");

    trail.className = "trail";

    trail.style.left =
    (document.querySelector(".rocket").offsetLeft + 20) + "px";

    trail.style.top =
    (document.querySelector(".rocket").offsetTop + 40) + "px";

    document.body.appendChild(trail);

    setTimeout(() => {

        trail.remove();

    },1000);

},300);


// Floating Asteroids

setInterval(() => {

    const asteroid = document.createElement("div");

    asteroid.className = "asteroid";

    asteroid.innerHTML = "☄️";

    asteroid.style.left = "100vw";
    asteroid.style.top = Math.random()*80 + "vh";

    document.body.appendChild(asteroid);

    setTimeout(() => {

        asteroid.remove();

    },6000);

},2500);


// Celebration

function spaceCelebration(){

    for(let i=0;i<30;i++){

        const star=document.createElement("div");

        star.className="celebrate";

        star.innerHTML="✨";

        star.style.left=Math.random()*100+"vw";
        star.style.top=Math.random()*100+"vh";

        document.body.appendChild(star);

        setTimeout(()=>{

            star.remove();

        },2000);

    }

}
// =========================
// DAY 13 GRAND FINALE
// =========================

function spaceEnding(){

document.querySelector(".card").innerHTML=`

<h1>🌌 Mission Complete 🚀</h1>

<p>

Captain Parth...

You travelled across the galaxy,

collected every star,

crossed every challenge,

and finally reached your destination.

💜

Remember...

The brightest star in this universe

will always be YOU.

✨🌌⭐

Happy Birthday!

</p>

<button onclick="location.reload()">

🚀 Restart Mission

</button>

`;

}

// Replace showWish()

const oldShowWish = showWish;

showWish = function(){

spaceCelebration();

oldShowWish();

setTimeout(spaceEnding,5000);

}