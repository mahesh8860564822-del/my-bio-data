function toggleTheme(){
document.body.classList.toggle("dark");
}

/* 2. Motivation Messages */
function showMotivation(){
const messages=[
"Keep coding every day 💻",
"You will become a great developer 🚀",
"Believe in yourself 💖",
"Success is coming soon ✨"
];
showToast(messages[Math.floor(Math.random()*messages.length)]);
}

/* 3. Toast Message */
function showToast(message){
let toast=document.getElementById("toast");
toast.innerText=message;
toast.style.display="block";
setTimeout(()=>toast.style.display="none",3000);
}

/* 4. Welcome Popup */
window.onload=function(){
document.getElementById("welcome").style.display="block";
};

/* 5. Close Welcome */
function closeWelcome(){
document.getElementById("welcome").style.display="none";
}

/* 6. Form Validation */
function validateForm(){
let name=document.getElementById("name").value;
let email=document.getElementById("email").value;
let message=document.getElementById("message").value;

if(name===""||email===""||message===""){
showToast("Please fill all fields!");
}else{
showToast("Message sent successfully 💌");
}
}

/* 7. Skill Animation */
window.addEventListener("scroll",()=>{
document.querySelectorAll(".progress div").forEach(bar=>{
if(bar.getBoundingClientRect().top<window.innerHeight){
bar.style.width=bar.dataset.width;
}});
});

/* 8. Live Clock */
function updateClock(){
let now=new Date();
document.getElementById("clock").innerText=
"Current Time: "+now.toLocaleTimeString();
}
setInterval(updateClock,1000);

/* 9. Visitor Counter */
let visits=localStorage.getItem("visits")||0;
visits++;
localStorage.setItem("visits",visits);
document.getElementById("visitor").innerText="Visitors: "+visits;

/* 10. Download CV */
function downloadCV(){
showToast("Downloading CV...");
window.open("https://example.com"); // replace with your CV link
}
