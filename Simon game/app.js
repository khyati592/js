let gameseq=[];
let userseq=[];

let started=false;
let level=0;

let btns=["yellow","blue","green","red"];


let h2=document.querySelector("h2");
 document.addEventListener("keydown",function(){
    if(!started){
        console.log("Game started");
        started=true;
        levelup();
    }
 });

 function gameflash(btn){
 btn.classList.add("flash");
 setTimeout(function(){
     btn.classList.remove("flash");
 }, 300);
 }

 function userflash(btn){
 btn.classList.add("userflash");
 setTimeout(function(){
     btn.classList.remove("userflash");
 }, 300);
 }

function levelup(){
    userseq=[];
    level++;
    h2.innerHTML="Level "+level;
    let randindx=Math.floor(Math.random()*4);
    let randcolor=btns[randindx];
    let randbtn=document.querySelector(`.${randcolor}`);// class red (color) se button mil gaya
   gameseq.push(randcolor);
    //random btn choosen
    gameflash(randbtn);
}

function check(idx){

if(userseq[idx]===gameseq[idx]){
    if(userseq.length===gameseq.length){
       setTimeout(levelup, 1000);
    }
    console.log("correct");
}else{
    h2.innerHTML="Game Over! your score is <b>"+level+"</b> <br> press any key to restart";
    document.querySelector("body").style.backgroundColor="red";
    setTimeout(function(){
        document.querySelector("body").style.backgroundColor="white";
    }, 200);

  reset();
}
}

function btnpress(){
    let btn=this;
    userflash(btn);

    usercolor=btn.getAttribute("id");
    userseq.push(usercolor);
    check(userseq.length-1);

}
let allbtns=document.querySelectorAll(".btn");
allbtns.forEach(function(btn){
    btn.addEventListener("click",btnpress);
});
function reset(){
    started=false;
    gameseq=[];
    userseq=[];
    level=0;
    
}