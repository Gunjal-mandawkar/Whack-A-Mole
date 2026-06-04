let best_score = 0;
let score = 0;
let molepos = null;
let moleintervalId = null;
let timeid = null;
const scoreE = document.getElementById('score');
const scoreB = document.getElementById('bscore');
const playagainbtn = document.getElementById('restartbtn');
const startbtn = document.getElementById('startbtn');

const cells = Array.from(document.querySelectorAll('.cell'));

function updateScoreboard() {
    scoreE.textContent = score;
    scoreB.textContent = best_score;
}

function randomgenmole() {
    
    cells.forEach(cell => cell.classList.remove('mole'));

    const randomIndex = Math.floor(Math.random() * cells.length);
    const randomCell = cells[randomIndex];

    randomCell.classList.add('mole');
    molepos = Number(randomCell.dataset.pos);
    

}
function endgame(){
    console.log("GAME OVER");
    if (moleintervalId) clearInterval(moleintervalId);
    cells.forEach(cell => cell.classList.remove('mole'));
    molepos = null;
    if (score > best_score) {
        best_score = score;
    }
    startbtn.style.display = "none";
    playagainbtn.style.display = "block";


}

function start() {
    if (timeid) clearTimeout(timeid);
    if (moleintervalId) clearInterval(moleintervalId);
    moleintervalId = setInterval(randomgenmole, 1000);
    randomgenmole();
    timeid = setTimeout(endgame,15000)
}

function playagain() {
    if (score > best_score) {
        best_score = score;
    }
    score = 0;
    
    molepos = null;
    cells.forEach(cell => cell.classList.remove('mole'));
    updateScoreboard();
    start();
}



cells.forEach(cell => {
    cell.addEventListener('click', () => {
        const pos = Number(cell.dataset.pos);
        if (pos === molepos) {
            score += 10;
            molepos = null;
            cell.classList.remove('mole');
            updateScoreboard();
        }
    });
});





playagainbtn.addEventListener('click', playagain);
startbtn.addEventListener('click', start);

updateScoreboard();
