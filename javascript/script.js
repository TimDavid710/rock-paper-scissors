function main (){

    let computerChoice = getComputerChoice();
    

    
        
    console.log(computerChoice);
}

function getComputerChoice(){
    let randomNumber = Math.floor(Math.random() * 12) + 1;

    if(randomNumber >=1 && randomNumber <= 4){
        return "rock";
    }
    else if(randomNumber >=5 && randomNumber <= 8){
        return "paper";
    }
    else if(randomNumber >=9 && randomNumber <= 12){
        return "scissors";
    } 
}

main();