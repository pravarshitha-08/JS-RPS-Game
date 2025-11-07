let userscore = 0;
let compscore = 0;
let msg = document.querySelector("#msg");
let scoreuser = document.querySelector("#user-score");
let scorecomp = document.querySelector("#comp-score");
let choices = document.querySelectorAll(".choice");
let compchoice = () => {
    let arr = ["rock", "paper", "scissors"];
    let random = Math.floor(Math.random() * 2);
    return arr[random];
}

let playGame = (userChoice) => {
    let compChoice = compchoice();
    if (userChoice === compChoice){
        draw();
    }
    else {
        let userWin = true;
        if (userChoice == "rock"){
            userWin = compChoice === "paper" ? false : true;
        }else if (userChoice == "paper"){
            userWin = compChoice === "scissors" ? false : true;
        }else {
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin, userChoice, compChoice);
    }
};
let draw = () => {
        msg.innerText = "Game Draw..!! Play again.";
        msg.style.backgroundColor = "#081b31";
}
let showWinner = (userWin, userChoice, compChoice) => {
    if (userWin){
        userscore++;
        scoreuser.innerText = userscore;
        msg.style.backgroundColor = "green";
        msg.innerText = `You Won! Your ${userChoice} beats ${compChoice}`;
    }else {
        compscore++;
        scorecomp.innerText = compscore;
        msg.style.backgroundColor = "red";
        msg.innerText = `You Lose!! ${compChoice} beats your ${userChoice}`;
    }
}
choices.forEach((i) => {
    i.addEventListener("click",() =>{
        let userChoice = i.getAttribute("id");
        playGame(userChoice);
    });
});