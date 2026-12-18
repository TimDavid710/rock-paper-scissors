// Defining global variables
let humanScore = 0;
let computerScore = 0;
function main (){

    let computerChoice = getComputerChoice();
    let humanChoice = getHumanChoice();

    playRound(humanChoice,computerChoice);
    

    
        
    console.log(`This is computer choice: ${computerChoice}`);
    console.log(`This is human choice: ${humanChoice}`);
    

}
// Get computer move
function getComputerChoice(){
    let randomNumber = Math.floor(Math.random() * 3) + 1;

    if(randomNumber === 1){
        return "rock";
    }
    else if(randomNumber === 2){
        return "paper";
    }
    else if(randomNumber === 3){
        return "scissors";
    } 
}
//Get the move of the Human
//1	Define a function to get the human choice
function getHumanChoice(){
    // converts the string input to an integer Number
    let inputNumber = Number(prompt("Enter a number: (1 for \"rock\"), (2 for \"paper\"), (3 for \"scissors\"): "));
    if(inputNumber === 1){
        return "rock";
    }
    else if(inputNumber === 2){
        return "paper";
    }
    else if (inputNumber === 3){
        return "scissors";
    }
}
function playRound(humanChoice, computerChoice) {
    let message;
    if (humanChoice === computerChoice){
        message = "it\'s a tie";
    }

    else if (humanChoice === "rock" && computerChoice === "scissors"){
        humanScore += 1;
        message = "You win! rock beats scissors";
    }
    else if (humanChoice === "scissors" && computerChoice === "rock"){
        computerScore += 1;
        message = "You lose! rock beats scissors";
    }

    else if (humanChoice === "scissors" && computerChoice === "paper"){
        humanScore += 1;
        message = "You win! scissors beat paper";
    }
    else if (humanChoice === "paper" && computerChoice === "scissors"){
        computerScore += 1;
        message = "You lose! scissors beat paper";
    }

    else if (humanChoice === "paper" && computerChoice === "rock"){
        humanScore += 1;
        message = "You win! paper beats rock";
    }
    else if (humanChoice === "rock" && computerChoice === "paper"){
        computerScore += 1;
        message = "You lose! paper beats rock";
    }

    console.log(message);
}


main();