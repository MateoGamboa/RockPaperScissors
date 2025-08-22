function getComputerChoice() {
    let rand = Math.floor(Math.random() * 3);
    let computerChoice;
    if (rand === 0) {
        computerChoice = "Scissors";
    }

    else if (rand === 1) {
        computerChoice = "Paper";
    }

    else computerChoice = "Rock";

    return computerChoice;
}

function getHumanChoice(){
    let humanChoice = prompt("Rock, Paper or Scissors: ");
    return humanChoice.charAt(0).toUpperCase() + humanChoice.slice(1).toLowerCase();
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice){


    console.log("Player: " + humanChoice);
    console.log("Computer: " + computerChoice);

    if ((humanChoice === "Rock" && computerChoice === "Paper") || 
        (humanChoice === "Paper" && computerChoice === "Scissors") ||
        (humanChoice === "Scissors" && computerChoice === "Rock")) {

            computerScore++;
            console.log("You lose! " + computerChoice + " beats " + humanChoice);
    }

    else if ((humanChoice === "Rock" && computerChoice === "Scissors") ||
             (humanChoice === "Paper" && computerChoice === "Rock") || 
             (humanChoice === "Scissors" && computerChoice === "Paper")) {
            
                humanScore++;
                console.log("You Win! " + humanChoice + " beats " + computerChoice);
    }  

    else if (humanChoice === computerChoice) {
        return console.log("Draw!")
    }

    else {
        console.log("Invalid input.")
    }

    console.log("Score (Human - Computer): " + humanScore + " - " + computerScore);
}



function playGame(){
    for (i = 1; i <=5; i++){
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
    }

    console.log("\n--- Score ---")
    console.log("    " + humanScore + " - " + computerScore);

    if (humanScore > computerScore) {
        console.log("   You Win")
    }

    else if (humanScore < computerScore) {
        console.log(" Computer Wins")
    }

    else {
        console.log("    Draw");
    }

}

playGame();

