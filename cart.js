function getCart() {
return JSON.parse(localStorage.getItem("trendyCart")) || [];
}
function saveCart(cart) {
localStorage.setItem("trendyCart",JSON.stringify(cart));
updateCartCount();
}
function addToCart(name,price) {
let cart=getCart();
let item=cart.find(p=>p.name===name);
if(item) {
item.quantity++;
} else {
cart.push({name:name,price:price,quantity:1});
}
saveCart(cart);
alert(name+" added to your cart!");
}
function updateCartCount() {
let cart=getCart();
let count=cart.reduce((sum,p)=>sum+p.quantity,0);
document.querySelectorAll(".cart-count").forEach(el=>el.innerText=count);
let homeCount=document.getElementById("cartCount");
if(homeCount) homeCount.innerText=count;
}
document.addEventListener("DOMContentLoaded",updateCartCount);