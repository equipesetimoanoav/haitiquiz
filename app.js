import { questions } from "./questions.js";

import {
db,
ref,
push,
set,
onValue
} from "./firebase.js";

const screens = document.querySelectorAll(".screen");

const newGroupBtn = document.getElementById("new-group-btn");
const rankingBtn = document.getElementById("ranking-btn");
const continueBtn = document.getElementById("continue-btn");
const startQuizBtn = document.getElementById("start-quiz-btn");
const finishBtn = document.getElementById("finish-btn");
const backHomeBtn = document.getElementById("back-home-btn");

const nicknameInput = document.getElementById("nickname-input");

const teamName = document.getElementById("team-name");
const questionCount = document.getElementById("question-count");
const category = document.getElementById("category");
const question = document.getElementById("question");
const answers = document.getElementById("answers");
const timerEl = document.getElementById("timer");
const progressBar = document.getElementById("progress-bar");

const finalTeam = document.getElementById("final-team");
const finalScore = document.getElementById("final-score");
const correctCount = document.getElementById("correct-count");
const wrongCount = document.getElementById("wrong-count");
const correctList = document.getElementById("correct-list");
const wrongList = document.getElementById("wrong-list");

const rankingList = document.getElementById("ranking-list");

let nickname = "";
let currentQuestion = 0;
let score = 0;
let timer = 40;
let interval;

let correctAnswers = [];
let wrongAnswers = [];

function showScreen(id){

screens.forEach(screen=>{
screen.classList.remove("active");
});

document.getElementById(id).classList.add("active");

}

newGroupBtn.onclick=()=>{
showScreen("nickname-screen");
};

continueBtn.onclick=()=>{

if(nicknameInput.value.trim()==="") return;

nickname = nicknameInput.value;

showScreen("rules-screen");

};

startQuizBtn.onclick=()=>{

showScreen("quiz-screen");

loadQuestion();

};

function loadQuestion(){

clearInterval(interval);

timer = 40;

startTimer();

const q = questions[currentQuestion];

teamName.innerText = nickname;

questionCount.innerText =
`Pergunta ${currentQuestion+1} de ${questions.length}`;

category.innerText = q.category;

question.innerText = q.question;

progressBar.style.width =
`${((currentQuestion)/questions.length)*100}%`;

answers.innerHTML = "";

q.answers.forEach((answer,index)=>{

const button = document.createElement("button");

button.classList.add("answer-btn");

const letters = ["A", "B", "C", "D"];

button.innerHTML = `
<div class="answer-content">

  <span class="answer-letter">
    ${letters[index]}
  </span>

  <span class="answer-text">
    ${answer}
  </span>

</div>
`;

button.onclick=()=>selectAnswer(index);

answers.appendChild(button);

});

}

function startTimer(){

timerEl.innerText = timer;

interval = setInterval(()=>{

timer--;

timerEl.innerText = timer;

const offset = 238 - (238 * timer / 40);

document.querySelector(".ring-progress")
.style.strokeDashoffset = offset;

if(timer<=0){

clearInterval(interval);

wrongAnswers.push(
questions[currentQuestion].question
);

score -=10;

nextQuestion();

}

},1000);

}

function selectAnswer(index){

clearInterval(interval);

const q = questions[currentQuestion];

if(index===q.correct){

score += 20 + timer;

correctAnswers.push(q.question);

}else{

score -=10;

wrongAnswers.push(q.question);

}

nextQuestion();

}

function nextQuestion(){

currentQuestion++;

if(currentQuestion < questions.length){

loadQuestion();

}else{

finishQuiz();

}

}

function finishQuiz(){

showScreen("loading-screen");

setTimeout(()=>{

saveResult();

showResults();

},5000);

}

function saveResult(){

const groupRef = push(ref(db,"groups"));

set(groupRef,{
nickname,
score,
correct:correctAnswers.length,
wrong:wrongAnswers.length,
correctAnswers,
wrongAnswers,
createdAt:new Date().toLocaleString()
});

}

function showResults(){

showScreen("result-screen");

finalTeam.innerText = nickname;

finalScore.innerText = score;

correctCount.innerText = correctAnswers.length;

wrongCount.innerText = wrongAnswers.length;

correctList.innerHTML = "";

wrongList.innerHTML = "";

correctAnswers.forEach(item=>{

const li = document.createElement("li");

li.innerText = item;

correctList.appendChild(li);

});

wrongAnswers.forEach(item=>{

const li = document.createElement("li");

li.innerText = item;

wrongList.appendChild(li);

});

}

finishBtn.onclick=()=>{

location.reload();

};

rankingBtn.onclick=()=>{

showScreen("ranking-screen");

loadRanking();

};

backHomeBtn.onclick=()=>{

showScreen("home-screen");

};

function loadRanking(){

const groupsRef = ref(db,"groups");

onValue(groupsRef,(snapshot)=>{

rankingList.innerHTML="";

const data = snapshot.val();

if(!data) return;

const groups = Object.values(data);

groups.sort((a,b)=>b.score-a.score);

groups.forEach((group,index)=>{

const div = document.createElement("div");

div.classList.add("ranking-item");

div.innerHTML=`

<span>#${index+1} ${group.nickname}</span>

<strong>${group.score} pts</strong>

`;

rankingList.appendChild(div);

});

});

}