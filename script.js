let cart =
JSON.parse(localStorage.getItem("cart")) || [];

updateCart();

/* Add To Cart */

function addToCart(name, price){

const existingItem =
cart.find(item => item.name === name);

if(existingItem){

existingItem.quantity++;

}else{

cart.push({
name:name,
price:price,
quantity:1
});

}

updateCart();
}

/* Update Cart */

function updateCart(){

const cartItems =
document.getElementById("cartItems");

const cartCount =
document.getElementById("cartCount");

const total =
document.getElementById("total");

cartItems.innerHTML = "";

let totalPrice = 0;
let totalItems = 0;

cart.forEach((item,index)=>{

totalPrice +=
item.price * item.quantity;

totalItems +=
item.quantity;

const li =
document.createElement("li");

li.innerHTML = `

<div>

<b>${item.name}</b>

<br>

₹${item.price}

× ${item.quantity}

</div>

<div>

<button
onclick="increaseQty(${index})">

+

</button>

<button
onclick="decreaseQty(${index})">

-

</button>

<button
onclick="removeItem(${index})">

🗑

</button>

</div>

`;

cartItems.appendChild(li);

});

cartCount.innerText =
totalItems;

total.innerText =
"Total: ₹" +
totalPrice.toLocaleString();

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

}

/* Increase Quantity */

function increaseQty(index){

cart[index].quantity++;

updateCart();

}

/* Decrease Quantity */

function decreaseQty(index){

if(cart[index].quantity > 1){

cart[index].quantity--;

}else{

cart.splice(index,1);

}

updateCart();

}

/* Remove Item */

function removeItem(index){

cart.splice(index,1);

updateCart();

}

/* Search Products */

function searchProducts(){

const input =
document.getElementById("searchInput")
.value
.toLowerCase();

const cards =
document.querySelectorAll(".card");

cards.forEach(card => {

const title =
card.querySelector("h3")
.innerText
.toLowerCase();

if(title.includes(input)){

card.style.display = "block";

}else{

card.style.display = "none";

}

});

}

/* Category Filter */

function filterProducts(category){

const cards =
document.querySelectorAll(".card");

cards.forEach(card => {

const cardCategory =
card.getAttribute(
"data-category"
);

if(
category === "All" ||
cardCategory === category
){

card.style.display =
"block";

}else{

card.style.display =
"none";

}

});

}

/* Page Load */

window.onload = () => {

updateCart();

};