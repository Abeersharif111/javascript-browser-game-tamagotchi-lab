/*-------------------------------- Constants --------------------------------*/



/*---------------------------- Variables (state) ----------------------------*/
let state = { boredom: 0, hunger: 0, sleepness: 0 }
let timer
let gameOver = false


/*------------------------ Cached Element References ------------------------*/
const boredomStatEl = document.querySelector('#boredom-stat')
console.log(boredomStatEl)
const hungerStatE1 = document.querySelector('#hunger-stat')
const sleepinessStatE1 = document.querySelector('#sleepiness-stat')
const playBtnEl = document.querySelector('#play')
console.log(playBtnEl)
const feedBtnEl = document.querySelector('#feed')
const sleepBtnEl = document.querySelector('#sleep')

const gameMessageEl = document.querySelector('#message')
console.log(gameMessageEl)
const resetBtnEl = document.querySelector('#restart')
console.log(resetBtnEl)
/*-------------------------------- Functions --------------------------------*/


function init() {
    resetBtnEl.classList.add('hidden')
    console.log(resetBtnEl)
    gameMessageEl.classList.add('hidden')
    gameOver = false
    state = { boredom: 0, hunger: 0, sleepness: 0 }
    boredomStatEl.textContent = state.boredom
    sleepinessStatE1.textContent = state.sleepness
    hungerStatE1.textContent = state.hunger
    console.log('init func')
    timer = setInterval(
        ()=> {
            runGame()
        },
        2000)
}
// console.log()


function runGame() {
    // console.log('rungame func')
    updateStates();
    checkGameOver();
    Render();
}
// console.log('the game is running')

function Render() {

    boredomStatEl.textContent = state.boredom
    sleepinessStatE1.textContent = state.sleepness
    hungerStatE1.textContent = state.hunger
    if (gameOver === true){
        console.log('salman')
        clearInterval(timer);
        resetBtnEl.classList.remove('hidden')
        console.log(resetBtnEl)
        gameMessageEl.classList.remove('hidden')
    }

}
// console.log('render')


function updateStates() {
    state.boredom += (Math.floor(Math.random() * 4))
    console.log(state.boredom)
    state.hunger += Math.floor(Math.random() * 4)
    state.sleepness += Math.floor(Math.random() * 4)
}
console.log(Math.floor(Math.random() * 4));

function checkGameOver() {

    console.log(state.hunger)
    if (state.boredom >= 10 || state.hunger >= 10 || state.sleepness >= 10)
        // console.log('salman')
        gameOver = true
}






function playBackBtnClick() {   // console.log('playbakbtnclick')
    state.boredom = 0
    state.hunger = 0
    state.sleepness = 0
    
    Render();
}

//playBackBtnClick ()

/*----------------------------- Event Listeners -----------------------------*/


playBtnEl.addEventListener('click', playBackBtnClick)
feedBtnEl.addEventListener('click', playBackBtnClick)
sleepBtnEl.addEventListener('click', playBackBtnClick)

resetBtnEl.addEventListener('click', init)

init()