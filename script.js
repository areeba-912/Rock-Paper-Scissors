let userScores = 0;
let compScores = 0;
const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const drawGame = () =>{
    console.log("game was draw")
    msg.innerText = "Game was Draw!😇 , Play again"
}

let showWinner = (userWin,userChoice,compChoice) =>{
    if(userWin){
        userScores++;
        userScorePara.innerText = userScores;
        msg.innerText = `you Win!🥳 your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green"
    }else{
        compScores++;
        compScorePara.innerText = compScores;
        msg.innerText = `you lose!😭 ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = "red"
    }
}
const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randIdx = Math.floor(Math.random()*3);
    return options[randIdx]
}

const playGame = (userChoice) => {
    const compChoice =  genCompChoice();
    if (userChoice === compChoice){
        drawGame();
    }
    else{
        let userWin = true;
        if(userChoice === "rock"){
           userWin = compChoice === "paper" ? false : true;
        }else if(userChoice === "paper"){
            userWin = compChoice === "scissors" ? false: true;
        }else{
            userWin = compChoice === "rock"? false: true; 
        }
        showWinner(userWin, userChoice, compChoice);
    }
}

choices.forEach((choice) => {
    choice.addEventListener("click", ()=>{
        const userChoice = choice.getAttribute("id");
        playGame(userChoice)
    })
})