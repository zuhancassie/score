let scoreEl = document.getElementById('score')
let points = 0

function addone() {
    points += 1
    scoreEl.innerText = points
}

function addtwo() {
    points += 2
    scoreEl.innerText = points
}


function addthree() {
    points += 3
    scoreEl.innerText = points
}
function reset () {
    points = 0
    scoreEl.innerText = points
}