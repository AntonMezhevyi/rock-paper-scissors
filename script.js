const getUserChoice = (userInput) => {
    userInput = userInput.toLowerCase();
    if (userInput === 'rock' || 'scissors' || 'paper') {
        return userInput;
    }
}

const getComputerChoice = () => {
    const randomNumber = Math.floor(Math.random() * 3);
    if (randomNumber === 0) {
        return 'rock';
    }
    if (randomNumber === 1) {
        return 'scissors';
    } 
    else {
        return 'paper';
    }
}

const determineWinner = (userChoice, computerChoice) => {
    if (userChoice === computerChoice) {
        return 'Tie.'
    }

    if (userChoice === 'rock') {
        if (computerChoice === 'paper') {
            return 'You Lost.';
        }
        else {
            return 'You Won!';
        }
    }

    if (userChoice === 'paper') {
        if (computerChoice === 'rock') {
            return 'You Won!';
        }
        else {
            return 'You Lost.';
        }
    }

    if (userChoice === 'scissors') {
        if(computerChoice === 'rock') {
            return 'You Lost.';
        }
        else {
            return 'You Won!';
        }
    }
}

const playGame = () => {
    const userChoice = getUserChoice('scissors');
    const computerChoice = getComputerChoice();

    console.log('You Chose: ' + userChoice);
    console.log('Computer Chose: ' + computerChoice);
    console.log('Result: ' + determineWinner(userChoice, computerChoice));
}

playGame();