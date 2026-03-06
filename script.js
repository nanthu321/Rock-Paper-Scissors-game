let arr = ["Rock", "Paper", "Scissors", "Lizard", "Spock"];
let container = document.querySelector(".container");
let result = document.querySelector(".result")
let userSelection = document.getElementById("userSelection");
let computerSelection = document.getElementById("computerSelection");
let again = document.getElementById("again");
let whoWon = document.getElementById("whoWon")
let computerSelectionImg = document.getElementById("computerSelectionImg");
let btnAction;

again.addEventListener("click", () => {
    again.innerText = "Next Move";
    document.getElementById("bothSelection").style.display ="flex";
    document.querySelector(".scoreBoard").style.display = "flex";
    result.style.display = "flex";
    container.style.display = "flex";
    result.style.display = "none";
})
container.addEventListener("click", () => {
    let computer = arr[Math.floor(Math.random() * 5)];
    computerSelectionImg.src ="images/"+computer+".svg";
    computerSelection.classList = "imgStyle"+" "+computer;
    if (event.target.tagName === "SECTION") {
        btnAction = event.target.dataset.action;
        userSelection.classList = "imgStyle"+" "+btnAction;
        userSelection.firstElementChild.src = event.target.firstElementChild.src;
        console.log(event.target.firstElementChild.src);
        container.style.display = "none";
        result.style.display = "flex";
    }
    else if(event.target.tagName == "IMG"){
        btnAction = event.target.parentElement.dataset.action;
        userSelection.firstElementChild.src = event.target.src;
        userSelection.classList = "imgStyle"+" "+btnAction;
        container.style.display = "none";
        result.style.display = "flex";
    }
   
    if (event.target.tagName == "SECTION" || event.target.tagName=="IMG") {
        if(btnAction == computer){
            whoWon.innerText = "Draw";
        }
        else if ((btnAction == "Rock") && ((computer == "Scissors") || computer == "Lizard")) {
            document.getElementById("userScore").value =  Number(document.getElementById("userScore").value)+1;
            whoWon.innerText = "User Won";
        }
        else if ((btnAction == "Paper") && ((computer == "Rock") || computer == "Spock")) {
            document.getElementById("userScore").value =  Number(document.getElementById("userScore").value)+1;
            whoWon.innerText = "User Won";
        }
        else if ((btnAction == "Scissors") && ((computer == "Paper") || computer == "Lizard")) {
            document.getElementById("userScore").value =  Number(document.getElementById("userScore").value)+1
            whoWon.innerText = "User Won"
        }
        else if ((btnAction == "Lizard") && ((computer == "Paper") || computer == "Spock")) {
            document.getElementById("userScore").value =  Number(document.getElementById("userScore").value)+1
            whoWon.innerText = "User Won"
        }
        else if ((btnAction == "Spock") && ((computer == "Scissors") || computer == "Rock")) {
            whoWon.innerText = "User Won"
            document.getElementById("userScore").value =  Number(document.getElementById("userScore").value)+1
        }
        else {
            whoWon.innerText = "Computer Won"
            document.getElementById("computerScore").value =  Number(document.getElementById("computerScore").value)+1
        }
    }

    if (document.getElementById("userScore").value == 5) {
        whoWon.innerText = "USER WON THIS GAME (Score : 5/5)";
        document.getElementById("bothSelection").style.display ="none"
        document.querySelector(".scoreBoard").style.display = "none";
        again.innerText = "Replay";
        document.getElementById("userScore").value = 0;
        document.getElementById("computerScore").value = 0;
    }
    if (document.getElementById("computerScore").value  == 5) {
        whoWon.innerText = "COMPUTER WON THIS GAME (score : 5/5)" ;
        again.innerText = "Try Again";
        document.getElementById("bothSelection").style.display ="none";
        document.querySelector(".scoreBoard").style.display = "none";
        document.getElementById("userScore").value = 0;
        document.getElementById("computerScore").value = 0;      
    }
});
