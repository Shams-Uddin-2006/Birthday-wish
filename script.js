const fixedDate = new Date(2004,8,23);

const today = new Date();

let years = today.getFullYear() - fixedDate.getFullYear();
let months = today.getMonth() - fixedDate.getMonth();
let days = today.getDate() - fixedDate.getDate();

if (days < 0){
    months--;
    const borrow = new Date(today.getFullYear(),today.getMonth(),0);

    days+=borrow.getDate();
}

if (months < 0){
    years--;
    months+=12;
}

document.getElementById("days").innerText ="The world got luckier since "+ years +" Years "+ months +" Months "+ days +" days!!"

const music = document.getElementById("audio");

function start() {
    music.play()

}

document.addEventListener("mousemove",start);