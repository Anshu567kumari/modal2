'use strict';

const modal=document.querySelector(".modal");
const overlay=document.querySelector(".overlay");
const btn1=document.querySelector(".div1");
const btn2=document.querySelector(".div2");
const btn3=document.querySelector(".div3");
const Closebtn=document.querySelector(".close-modal");
console.log(btn1.textContent);
console.log(btn2.textContent);
console.log(btn3.textContent);


function openmodal(){
    modal.classList.remove("hidden");
    overlay.classList.remove("hidden");
}
function closemodal(){
    modal.classList.add("hidden");
    overlay.classList.add("hidden");
}


Closebtn.addEventListener("click",closemodal);
overlay.addEventListener("click",closemodal);

btn1.addEventListener("click",openmodal);
btn2.addEventListener("click",openmodal);
btn3.addEventListener("click",openmodal);

