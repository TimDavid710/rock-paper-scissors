function main (){

    let humanScore = 0;
    let computerScore = 0;

    let computerChoice = getComputerChoice();
    let humanChoice = getHumanChoice();
    

    
        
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



main();