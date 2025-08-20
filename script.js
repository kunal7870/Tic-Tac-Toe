const boxes = document.querySelectorAll(".box");
const resetBtn = document.getElementById("reset")
let intro = document.getElementById("intro");

let turn0 = true; //playerX,playerY

const winningPatterns = [
    [0,1,2],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [3,4,5],
    [6,7,8],
    [0,4,8],
    [2,4,6]
]
function checkWinner(){
    for (let pattern of winningPatterns) {
        let pos1val = boxes[pattern[0]].textContent;
        let pos2val = boxes[pattern[1]].textContent;
        let pos3val = boxes[pattern[2]].textContent;

        if(pos1val != "" && pos2val != ""&&pos3val !=""){
            if(pos1val == pos2val && pos2val == pos3val){
                // alert(`Winner is ${pos1val}!`);
                intro.textContent = `Last Winner was ${pos1val}`;
                resetBtn.click();
            }
        }
    }
}


boxes.forEach((box) => {
    box.addEventListener("click",()=>{
        console.log("box was clicked");
        if(turn0){
            box.textContent = "O";
            turn0 = !turn0;
        }
        else {
            box.textContent = "X";
            turn0 = !turn0;
        }
        box.disabled = true;

        checkWinner();
    })
    
});

resetBtn.addEventListener("click",()=>{
    boxes.forEach((element) => {
        element.textContent = "";
        element.disabled = false;
        // intro.textContent = `Tic Tac Toe`;
    });
    
})

// checkWinner();

const welcome = document.getElementById("welcome");
const startGame = document.getElementById("startGame");
const game = document.getElementById("game");

startGame.addEventListener("click", () => {
  welcome.classList.add("hidden"); // slide up
  setTimeout(() => {
    welcome.style.display = "none"; // remove after slide
    game.style.display = "block";   // show game
  }, 1000); // match transition duration
});
