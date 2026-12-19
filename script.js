"use strict";

    let stickers = ["Mikel jordin", "john pork","pepe pan dziobak",
    "bardzo bardzo droga kosa cs go","mityczne japuszko","Jakaś losowa rzecz"];
    let rarity = ["pospolity","rzadki","epicki","legendarny","mityczny"];
    let counter = 0;
    let table = document.getElementById("album");
    let btn = document.getElementById("draw-btn");

console.log(stickers[0]);

    

function drawSticker() {
    let index = Math.floor(Math.random() * stickers.length);
    return stickers[index];

}
function drawRarity(){
    let roll = Math.random();
    if (roll < 0.01) return "mityczny";
    if (roll < 0.15) return "legendarny";
    if (roll < 0.30) return "epicki";
    if (roll < 0.60) return "rzadki";
    return "pospolity";
    
}

function addToAlbum(){
    
        let sticker = drawSticker();
        let rar = drawRarity();
        counter = counter +1;
        let row = table.insertRow();



        row.insertCell().textContent = counter;
        row.insertCell().textContent = sticker;
        row.insertCell().textContent = rar;
        row.classList.add(rarity);

    }
btn.addEventListener("click",addToAlbum );


