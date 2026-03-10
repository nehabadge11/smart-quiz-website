const questions=[
{
q:"Which language is used for styling web pages?",
o:["HTML","CSS","Python","Java"],
a:1
},
{
q:"Which is JavaScript framework?",
o:["Django","React","Laravel","Flask"],
a:1
},
{
q:"Which tag creates hyperlink?",
o:["a","link","href","url"],
a:0
}
];

let index=0;
let score=0;
let time=10;
let timer;

function showTab(id){

let tabs=document.getElementsByClassName("tab");

for(let t of tabs){
t.classList.add("hidden");
}

document.getElementById(id).classList.remove("hidden");

}

function loadQuestion(){

let q=questions[index];

document.getElementById("question").innerText=q.q;

let btn=document.getElementsByClassName("option");

for(let i=0;i<btn.length;i++){
btn[i].innerText=q.o[i];
}

startTimer();

updateProgress();

}

function checkAnswer(i){

if(i===questions[index].a){
score++;
}

}

function nextQuestion(){

index++;

if(index<questions.length){
loadQuestion();
}
else{
showResult();
}

}

function showResult(){

document.getElementById("quiz").classList.add("hidden");
document.getElementById("result").classList.remove("hidden");

document.getElementById("score").innerText=score+"/"+questions.length;

document.getElementById("leaderScore").innerText="Best Score: "+score;

}

function restartQuiz(){
location.reload();
}

function updateProgress(){

let percent=((index)/questions.length)*100;

document.getElementById("progress").style.width=percent+"%";

}

function startTimer(){

clearInterval(timer);

time=10;

document.getElementById("timer").innerText=time;

timer=setInterval(()=>{

time--;

document.getElementById("timer").innerText=time;

if(time==0){
nextQuestion();
}

},1000);

}

function toggleTheme(){

document.body.classList.toggle("dark");

}

loadQuestion();
