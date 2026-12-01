// storing correct answers in an array
var answers = ["a", "c", "c", "d", "b"];

function checkScore() {
    var score = 0;
    var total = 5;

    for (var i = 1; i <= total; i++) {
        var options = document.getElementsByName("q" + i);
        
        for (var j = 0; j < options.length; j++) {
            if (options[j].checked) {
                if (options[j].value == answers[i - 1]) {
                    score++;
                }
            }
        }
    }

    document.getElementById("result").innerHTML = "Your Final Score is: " + score + " / " + total;
}

function resetQuiz() {
    document.getElementById("quizForm").reset();
    document.getElementById("result").innerHTML = "";
}