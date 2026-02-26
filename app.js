var char1 = document.getElementById("char1");
var char2 = document.getElementById("char2");

var left = 0;
var right = 0;

function animateChar(event) {   
    console.log(event.keyCode);
    
    if(event.keyCode == 68 && left < 1500) {
        left = left + 10;
        char1.style.left = left + "px";
        char1.src = "https://www.fightersgeneration.com/characters/alicewf.gif";
        setTimeout(()=>{
            char1.src = "https://www.fightersgeneration.com/characters/alicestance.gif";
        },2200);
        char1.style.transform = "scaleX(1)";
    }

    if(event.keyCode == 65 && left > 10) {   
        left = left - 10;
        char1.style.left = left + "px";
        char1.style.transform = "scaleX(-1)";
    }

    if(event.keyCode === 32){
        char1.src = "https://www.fightersgeneration.com/np8/char/alice-chi.gif";
        setTimeout(()=>{
            char1.src = "https://www.fightersgeneration.com/characters/alicestance.gif";
        },2000);
    }


if(event.keyCode == 39 && right >0) {
    right = right - 10;
    char2.style.right = right + "px";
    char2.style.transform = "scaleX(1)";
}


if(event.keyCode == 37 && right < 1300) {
    right = right + 10;
    char2.style.right= right + "px";
    char2.style.transform = "scaleX(-1)";
}

if (event.keyCode === 38){
    char2.src = "https://www.fightersgeneration.com/characters/alex-jump.gif";
    setTimeout(()=>{
            char2.src = "https://www.fightersgeneration.com/characters/alex-ts-stance.gif";
        },1000);
}
if (event.keyCode === 40){
    char2.src = "https://www.fightersgeneration.com/characters/alex-jab.gif";
     setTimeout(()=>{
            char2.src = "https://www.fightersgeneration.com/characters/alex-ts-stance.gif";
        },500);
}
}


window.onkeydown = function(e) {
    animateChar(e);
}