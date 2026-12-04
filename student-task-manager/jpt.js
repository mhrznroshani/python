
const rps = {
    playerScore: 0,
    computerScore: 0,

    playRound(playerChoice) {
        const choices = ["rock", "paper", "scissors"];

        const computerChoice = choices[Math.floor(Math.random() * 3)];

        console.log("Player:", playerChoice);
        console.log("Computer:", computerChoice);

        if (playerChoice === computerChoice) {
            return "tie";
        }

        if (
            (playerChoice === "rock" && computerChoice === "scissors") ||
            (playerChoice === "paper" && computerChoice === "rock") ||
            (playerChoice === "scissors" && computerChoice === "paper")
        ) {
            this.playerScore++;
            return "player";
        } else {
            this.computerScore++;
            return "computer";
        }
    },

    getWinningPlayer() {
        if (this.playerScore > this.computerScore) {
            return "player";
        } else if (this.computerScore > this.playerScore) {
            return "computer";
        } else {
            return "tie";
        }
    },

    reset() {
        this.playerScore = 0;
        this.computerScore = 0;
    },
};

