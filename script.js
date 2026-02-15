let userName;

let countA = 0;
let countB = 0;

userName = prompt("Hiii, What's your name?");

document.getElementById("welcomeMessage").textContent = "Welcome, " + userName + "🌸 \nReady for a tiny Temperament check?";

document.getElementById("startButton").onclick = function () {
    let answer1 = prompt(
        "You prefer: \nA. Quiet time alone \nB. Fun time with friends"
    );

    if (answer1 === "A" || answer1 === "a") {
        countA++;
        }
        else if (answer1 == "B" || answer1 == "b") {
            countB++;
        }

    let answer2 = prompt(

        "you prefer: \nA. Reading and Journaling \nB. Partying and hanging out"
    );

     if (answer2 === "A" || answer2 === "a") {
        countA++;
        }
        else if (answer2 == "B" || answer2 == "b") {
            countB++;
        }

        let answer3 = prompt(

        "you make decisions mostly by: \nA. Thinking deeply \nB. Acting quickly"
    );

     if (answer3 === "A" || answer3 === "a") {
        countA++;
        }
        else if (answer3 == "B" || answer3 == "b") {
            countB++;
        }

        let answer4 = prompt(

        "your weekend feels better when you: \nA. Relax quietly \nB. Go out and have fun"
    );

     if (answer4 === "A" || answer4 === "a") {
        countA++;
        }
        else if (answer4 == "B" || answer4 == "b") {
            countB++;
        }

        let answer5 = prompt(

        "Friends describe you as: \nA. Calm and thoughtful \nB. Energetic and lively"
    );

     if (answer5 === "A" || answer5 === "a") {
        countA++;
        }
        else if (answer5 == "B" || answer5 == "b") {
            countB++;
        }

        let answer6 = prompt(

        "You feel happier when you: \nA. Have peaceful moments alone \nB. Share exciting moments with others"
    );

     if (answer6 === "A" || answer6 === "a") {
        countA++;
        }
        else if (answer6 == "B" || answer6 == "b") {
            countB++;
        }

        let resultText;
        if (countA > countB) {
            resultText = "You are calm Peaceful and thoughtful 🌿";
        } else if (countB > countA) {
            resultText = "You are lively, social, and energetic 🌸"
        } else {
            resultText = "You are a beautiful balance of calm energy✨"
        }

        document.getElementById("resultMessage").textContent = resultText;

        startButton.style.display = "none";

        endButton.style.display = "inline-block";
};

endButton.onclick = function () {
    resultMessage.textContent = "Thank you for taking the quiz, " + userName + " 🌸";
    endButton.style.display = "none";
}

