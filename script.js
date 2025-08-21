let choices = document.querySelectorAll(".option");
let resetGame = document.querySelector("#reset");
let compCount = document.querySelector("#compScore");
let userCount = document.querySelector("#userScore");
let msg = document.querySelector(".winner");
let compOP = null;
let userOP = null;
let compScore = 0;
let userScore = 0;

gen = ["Rock","Paper","Scissors"];

let userChoice = (selection) => {
    userOP = selection;
}

let CompChoice = () => {
    let random = Math.floor(Math.random()*3);
    compOP = gen[random];
};


choices.forEach(choice =>
    choice.addEventListener("click", () => {
        let selection = choice.getAttribute("id");
        userChoice(selection);
        CompChoice();
        gameL();
    }
));

let GameWin = (userWin) => {
    if (userWin === true){
        msg.innerText = `Computer's Choice ${compOP}: YOU WIN`;
        msg.id = "winner-back";
        msg.style.color = "green";
        userScore++;
        userCount.innerText = userScore;
        compCount.innerText = compScore;
        
    } else { 
        msg.innerText = `Computer's Choice ${compOP}: YOU LOST`;
        msg.id = "winner-back";
        msg.style.color = "red";
        compScore++ ;
        compCount.innerText = compScore;
        userCount.innerText = userScore;
    }
};

let gameL = () => {
    if(compOP === userOP){
        msg.innerText =  `Computer's Choice ${compOP}: DRAW`;
        msg.id = "winner-back";
        msg.style.color = "grey";
        return ;
    } else if(compOP === "Rock"){
        userWin = userOP === "Paper" ? true : false;
    } else if(compOP === "Paper"){
        userWin = userOP === "Scissors" ? true : false;
    } else if (compOP === "Scissors") {
        userWin = userOP === "Rock" ? true : false;
    }      
    GameWin(userWin);
};

resetGame.addEventListener("click", () => {
    compScore = 0;
    userScore = 0;
    compCount.innerText = compScore;
    userCount.innerText = userScore;
});