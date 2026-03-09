function menu(){

document.getElementById("menu").scrollIntoView({
behavior:"smooth"
})

}
const images = document.querySelectorAll(".takjil-img")

images.forEach((img, index)=>{

setTimeout(()=>{

img.classList.add("show")

}, index * 400)

})
const cards = document.querySelectorAll(".menu-card")

window.addEventListener("scroll",()=>{

const trigger = window.innerHeight * 0.85

cards.forEach(card =>{

const top = card.getBoundingClientRect().top

if(top < trigger){
card.classList.add("show")
}

})

})
// LIKE BUTTON

const likeButtons = document.querySelectorAll(".like-btn")

likeButtons.forEach(btn =>{

btn.addEventListener("click",()=>{

btn.classList.toggle("active")

})

})


// CART

let cart = 0

const cartCount = document.getElementById("cart-count")

const cartButtons = document.querySelectorAll(".cart-btn")

cartButtons.forEach(button=>{

button.addEventListener("click",()=>{

cart++

cartCount.innerText = cart

})

})

//js baru
function likeMenu(menu,btn){

fetch("http://127.0.0.1:5000/like/"+menu,{
method:"POST"
})
.then(res=>res.json())
.then(data=>{
btn.querySelector(".like-count").innerText = data.likes;
});

}

function loadLikes(){

document.querySelectorAll(".like-btn").forEach(btn=>{

let menu = btn.getAttribute("onclick")
.match(/'([^']+)'/)[1];

fetch("http://127.0.0.1:5000/likes/"+menu)
.then(res=>res.json())
.then(data=>{
btn.querySelector(".like-count").innerText = data.likes;
});

});

}

window.onload = loadLikes;