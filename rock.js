function getComputerChoice() {
    let choice = Math.ceil(Math.random() * 3);
    switch (choice) {
        case 1: return "rock"
        case 2: return "paper"
        case 3: return "scissors"
    }
}

function getHumanChoice() {
    while(true) {
        let choice = prompt("rock or paper or scissors?").toLowerCase()
        if (choice === 'rock' || choice ==='paper' || choice === 'scissors') {
            return choice
        }
        else 
            {alert("please try again")}
    }
}

let humanScore = 0
let computerScore = 0
let nowScore = 'humanscore ' + humanScore + ' : ' + 'computerscore ' + computerScore

function playRound() {
    const computerChoice = getComputerChoice()
    const humanChoice = getHumanChoice()
    const winChoice = {
        'rock' : 'scissors',
        'paper' : 'rock',
        'scissors' : 'paper'
    }
    if (computerChoice === humanChoice) {
        console.log("It's a tie")
    }
    else if (winChoice[humanChoice] === computerChoice) {
        console.log("You are winner!")
        humanScore ++
        nowScore = 'humanscore ' + humanScore + ' : ' + 'computerscore ' + computerScore
    }
    else {
        console.log('You lost')
        computerScore ++
        nowScore = 'humanscore ' + humanScore + ' : ' + 'computerscore ' + computerScore
    }
}

function playGame() {
    for (let i = 0; i < 5; i ++) {
        playRound()
        console.log(nowScore)
    }
    console.log(humanScore > computerScore ? 'human win' : 'human lose');
}

playGame()