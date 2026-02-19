let startbtn = document.querySelector(".start")
let stopbtn = document.querySelector(".stop")
let resetbtn = document.querySelector(".reset")
let displaytimer = document.querySelector(".displaytimer")
let boxes = document.querySelectorAll(".box")
let array = Array.from(boxes)

function getcolor() {
    let r = Math.floor(0 + Math.random() * 255)
    let g = Math.floor(0 + Math.random() * 255)
    let b = Math.floor(0 + Math.random() * 255)
    return `rgb(${r},${g},${b})`
}
msec = 0;
sec = 0;
min = 0;
let timerid = null;
startbtn.addEventListener("click", () => {
    if (timerid !== null) {
        clearInterval(timerid)
    }
    timerid = setInterval(() => {
        array.forEach(e => {
            e.style.backgroundColor = getcolor();
        })
        timer()
    }, 10)
})
stopbtn.addEventListener("click", () => {
    clearInterval(timerid)
})
resetbtn.addEventListener("click", () => {
    clearInterval(timerid)
    displaytimer.innerHTML = `00:00:00`
    msec = sec = min = 0;
    array.forEach(e => {
        e.style.backgroundColor = ""
    });


})
function timer() {
    msec++
    if (msec == 100) {
        msec = 0;
        sec++
        if (sec == 60) {
            sec = 0;
            min++
        }
    }
    let msecstring = msec < 10 ? `0${msec}` : msec
    let secstring = sec < 10 ? `0${sec}` : sec
    let minstring = min < 10 ? `0${min}` : min
    displaytimer.innerHTML = `${minstring}:${secstring}:${msecstring}`
}