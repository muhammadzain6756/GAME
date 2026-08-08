let img =document.querySelectorAll("img");
let button =document.querySelector("button");
let pc=document.getElementById("pc");
let user=document.getElementById("user");

let pcCount=0;
let userCount=0;


let computer =()=>{
let  array=["paper","rock","scissors" ];
let index= Math.floor(Math.random()*3);
let pcChoice=array[index];
 return pcChoice;
};


img.forEach((img)=>{
img.addEventListener("click",()=>{
let userChoice=img.getAttribute("id");
let pcChoice=computer();
console.log( "pc "+pcChoice);
console.log("user "+userChoice);

let win  = false;
if (pcChoice===userChoice) {
    button.innerText="Draw";
    button.style.color="blue";
    console.log("Draw");
    return;

} else if(userChoice==="rock") {
win= pcChoice!=="paper";

} else if(userChoice==="scissors") {
win= pcChoice!=="rock";

} else{
win= pcChoice!=="scissors";
};

if (win) {
    ++userCount;
    console.log("user winner");
    button.innerText="user winner";
    button.style.color="green";
    user.innerText=userCount;

}else {
    ++pcCount;
     console.log("Computer Winner");
      button.innerText="Computer Winner";
      button.style.color="red";
      pc.innerText=pcCount;
};

});

});
