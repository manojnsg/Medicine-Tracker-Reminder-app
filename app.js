if ('serviceWorker' in navigator) {
navigator.serviceWorker.register('service-worker.js');
}

function toggleMenu(){
let menu=document.getElementById("sideMenu");
menu.style.left = menu.style.left==="0px" ? "-250px" : "0px";
}

function showPage(id){
document.querySelectorAll(".page").forEach(p=>p.style.display="none");
document.getElementById(id).style.display="block";
toggleMenu();
}
showPage("home");

function signup(){
localStorage.setItem("user",signupUser.value);
localStorage.setItem("pass",signupPass.value);
alert("Signup Success");
showPage("login");
}

function login(){
if(loginUser.value===localStorage.getItem("user") &&
loginPass.value===localStorage.getItem("pass")){
showPage("dashboard");
}else alert("Invalid Login");
}

function logout(){showPage("home");}

function addMedicine(){
let name=medName.value;
let dose=medDose.value;
let time=medTime.value;

if(!name || !dose || !time){
alert("Fill all fields");
return;
}

scheduleNotification(name,dose,time);
alert("Reminder Set");
}

function scheduleNotification(name,dose,time){

Notification.requestPermission();

let reminder=new Date(time).getTime();
let now=new Date().getTime();
let delay=reminder-now;

if(delay>0){
setTimeout(()=>{

navigator.serviceWorker.ready.then(reg=>{
reg.showNotification("💊 "+name+" ("+dose+")",{
body:"Please take your medicine",
actions:[
{action:"taken",title:"Taken"},
{action:"notTaken",title:"Not Taken"}
],
requireInteraction:true
});
});

},delay);
}
}

navigator.serviceWorker.addEventListener("message",function(e){
if(e.data.type==="SAVE_RECORD"){
let history=JSON.parse(localStorage.getItem("history"))||[];
history.push(e.data.data);
localStorage.setItem("history",JSON.stringify(history));
displayHistory();
}
});

function displayHistory(){
let history=JSON.parse(localStorage.getItem("history"))||[];
historyList.innerHTML="";
history.forEach(h=>{
historyList.innerHTML+=`<li>${h}</li>`;
});
}

function saveProfile(){
localStorage.setItem("profile",profileName.value);
alert("Saved");
}