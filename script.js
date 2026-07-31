//  QUESTIONS 

const quiz = [

{
    question: "Which HTML tag is used to create a hyperlink?",
    answers: ["<a>", "<link>", "<href>", "<url>"],
    correct: 0
},

{
    question: "Which CSS property is used to change the text color?",
    answers: ["font-color", "text-color", "color", "background-color"],
    correct: 2
},
{
    question: "Which CSS property is used to change the background color?",
    answers: ["bgcolor", "background-color", "color", "background-image"],
    correct: 1
},

{
    question:"HTML stands for?",
    answers:[
        "Hyper Text Markup Language",
        "Home Tool Markup Language",
        "Hyperlinks and Text Markup Language",
        "Hyper Tool Markup Language"
    ],
    correct:0
},

{
    question:"CSS is used for?",
    answers:[
        "Styling Web Pages",
        "Programming",
        "Database",
        "Operating System"
    ],
    correct:0
},

{
    question:"JavaScript is a ____ ?",
    answers:[
        "Programming Language",
        "Database",
        "Browser",
        "Software"
    ],
    correct:0
},

{
    question:"Which symbol is used for comments in JavaScript?",
    answers:[
        "//",
        "#",
        "<!---->",
        "**"
    ],
    correct:0
},

{
    question:"Which method prints output in Console?",
    answers:[
        "console.log()",
        "print()",
        "printf()",
        "echo()"
    ],
    correct:0
},

{
    question:"Which company developed JavaScript?",
    answers:[
        "Netscape",
        "Google",
        "Microsoft",
        "Apple"
    ],
    correct:0
},

{
    question:"Which keyword declares a variable?",
    answers:[
        "let",
        "var",
        "const",
        "All of the Above"
    ],
    correct:3
}

];

//  VARIABLES

const question = document.getElementById("question");
const answers = document.getElementById("answers");
const scoreBox = document.getElementById("score");
const time = document.getElementById("time");
const questionNo = document.getElementById("questionNo");

let current = 0;
let score = 0;
let timer = 15;
let interval;

//  START QUIZ 

loadQuestion();

//  LOAD QUESTION

function loadQuestion(){
    clearInterval(interval);
    timer = 15;
    time.innerHTML = timer;
    interval = setInterval(countDown,1000);
    questionNo.innerHTML = `Q ${current+1} / ${quiz.length}`;
    question.innerHTML = quiz[current].question;
    answers.innerHTML = "";
    quiz[current].answers.forEach((answer,index)=>{
        let button = document.createElement("button");
        button.innerText = answer;
        button.onclick = ()=>checkAnswer(index);
        answers.appendChild(button);
    });
}

// CHECK ANSWER 

function checkAnswer(index){
    clearInterval(interval);
    const buttons = document.querySelectorAll("#answers button");
    buttons.forEach(button=>button.disabled=true);
    if(index===quiz[current].correct){
        score++;
        scoreBox.innerHTML = score;
        buttons[index].classList.add("correct");
    }
    else{
        buttons[index].classList.add("wrong");
        buttons[quiz[current].correct].classList.add("correct");
    }
    setTimeout(nextQuestion,2000);
}

//  TIMER 

function countDown(){
    timer--;
    time.innerHTML = timer;
    if(timer===0){
        clearInterval(interval);
        const buttons=document.querySelectorAll("#answers button");
        buttons.forEach(button=>button.disabled=true);
        buttons[quiz[current].correct].classList.add("correct");
        setTimeout(nextQuestion,2000);
    }
}

// NEXT QUESTION 

function nextQuestion(){
    current++;
    if(current<quiz.length){
        loadQuestion();
    }
    else{
        showResult();
    }
}

// SHOW RESULT

function showResult(){
    let bestScore = Number(localStorage.getItem("bestScore")) || 0;
    if(score > bestScore){
        bestScore = score;
        localStorage.setItem("bestScore",bestScore);
    }
    document.querySelector(".quiz-box").classList.add("hide");
    document.querySelector(".result").classList.remove("hide");
    document.getElementById("finalScore").innerHTML =
    `You scored ${score} out of ${quiz.length}`;
    document.getElementById("resultBest").innerHTML =
    bestScore;
}

// PLAY AGAIN 

function restartQuiz(){
    current = 0;
    score = 0;
    timer = 15;
    scoreBox.innerHTML = 0;
    document.querySelector(".quiz-box").classList.remove("hide");
    document.querySelector(".result").classList.add("hide");
    loadQuestion();
}