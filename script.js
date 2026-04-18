document.querySelector(".hero button").addEventListener("click", function(){
alert("Welcome! Let's build your dream website.");
});

window.addEventListener("scroll", function(){
let navbar = document.querySelector(".navbar");

if(window.scrollY > 50){
navbar.style.background = "#111";
}
else{
navbar.style.background = "rgba(0,0,0,0.85)";
}
});