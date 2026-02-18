function startTest() {

    let score = 0;
    let sleep = Number(prompt("How many hours do you sleep per day?"));
    if (sleep >= 4 && sleep <= 12) {
        score++;
    }
    let tired = prompt("Do you get tired? (yes/no)");
    if (tired && tired.toLowerCase() === "yes") {
        score++;
    }
    let phrase = prompt("Type this exactly as shown: I am not a robot");
    if (phrase === "I am not a robot") {
        score++;
    }
    let mindChange = prompt("Have you ever changed your mind after making a decision? (yes/no)");

    if (mindChange && mindChange.toLowerCase() === "yes") {
        score++;
    }
    if (score >= 3) {
        alert("You are definitely human!");
    } 
    else if (score >= 1) {
        alert("Half human, half robot!");
    } 
    else {
        alert("You are a Robot!");
    }

    console.log("Final Score:", score);
}
