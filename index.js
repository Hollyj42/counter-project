let saveEL = document.getElementById("saveEl")
let people = document.getElementById("count-el")
let count = 0

function increment() {
  count++
  people.innerText = count
}

function save() {
    let countStr = count + " - "

    saveEL.textContent += countStr
    people.innerText = 0;
    count = 0
}
