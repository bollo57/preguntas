const btnRandom = document.querySelector("#ramdom-btn")
function moverAleatoriamente(btn){
 btn.style.fonWeight = "bolder";
 btn.style.position = "absolute";
 btn.style.top = Math.floor(Math.random() * 90 + 5) +"%";
 btn.style.left = Math.floor(Math.random() * 90 + 5) +"%";

}
btnRandom.addEventListener("mouseenter", function (e){
    moverAleatoriamente(e.target)
})