let gameSeq=[];
let userSeq = [];
let btns = ["red","yellow","green","purple"];
let started = false;
let level = 0
let h2 = document.querySelector("h2");
document.addEventListener("keypress", function(){
    if (started == false){
        console.log("game is started");
        started = true;
        levelup();
    }
});
function btnflash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}
function levelup(){
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;
    let btnidx = Math.floor(Math.random()*4);
    let btnclr = btns[btnidx];
    gameSeq.push(btnclr);
    let btn = document.querySelector(`.${btnclr}`) 
    btnflash(btn);
}
function anscheck(idx){
    if(userSeq[idx] === gameSeq[idx]){
        if(userSeq.length == gameSeq.length){
            setTimeout(levelup,1000);
        }
    }else{
        h2.innerHTML = `Game over! Your score was <b>${level - 1} </b> <br>press any key to start`;
        document.querySelector("body").style.backgroundColor = "red";
        document.querySelector("body").style.Color = "white";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor = "white";
            document.querySelector("body").style.Color = "black";
        },150);
        reset();
    };
}
function btnpress(){
    let btn = this;
    btnflash(this);
    let usercolor = this.classList[1];
    userSeq.push(usercolor);
    anscheck(userSeq.length - 1);
}
let allbtns = document.querySelectorAll(".btn"); 
for(btn of allbtns){
    btn.addEventListener("click", btnpress);
};
function reset(){
    gameSeq=[];
    userSeq = [];
    started = false;
    level = 0;
};
