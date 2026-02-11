var cart = JSON.parse(localStorage.getItem("cart")) || [];
var cartItems = document.querySelector(".cartItems");
var totalDiv = document.querySelector(".total");
var itemTotal = document.querySelector(".itemTotal")

const titleNav = document.querySelector(".titleNav");

const page = window.location.pathname.split("/").pop();
if (page === "index.html") {
  titleNav.textContent = "ITI ElectroShop";
} else if (page === "favorites.html") {
  titleNav.textContent = "Favorites";
} else if (page === "cart.html") {
  titleNav.textContent = "Cart";
} else {
  titleNav.textContent = "Welcome";
}

function displayCart() {
  if (cart.length === 0) {
    cartItems.innerHTML = "Cart is empty";
    totalDiv.innerHTML = "";
    return;
  }

  var cartona = "";
  var total = 0;

  for (var i = 0; i < cart.length; i++) {
    var product = products.find(function (p) {
      return p.id === cart[i].id;
    });

    var itemTotal = product.price * cart[i].qty;
    total += itemTotal;

    cartona += `
      <div class="card">
      <img src = "${product.image}" alt="image"/>
      <div class ="details" >
        <h4>${product.title}</h4>
        <p>Price: ${product.price}</p>
        <div class="qty-control" >
            <button class="dec" onclick="decreaseQty(${product.id})">-</button>
            <span>${cart[i].qty}</span>
            <button class="inc" onclick="increaseQty(${product.id})">+</button>
        </div>
        <button onclick="removeFromCart(${product.id})">Remove</button>
        <p class ="itemTotal"style ="padding-top:10px">Item Total: ${itemTotal}</p>
        </div>
      </div>
    `;
  }
  cartItems.innerHTML = cartona;
  totalDiv.innerHTML = "Total: " + total;
}

displayCart();



function decreaseQty(id){
    var element = cart.find (function(ele){
        return ele.id === id
    })
    if(element.qty > 1){
        element.qty--
    }   
    localStorage.setItem("cart" , JSON.stringify(cart))
    displayCart()
}

function increaseQty(id){
    var ele = cart.find (function(ele){
        return ele.id === id
    })
    ele.qty++;
    localStorage.setItem("cart" , JSON.stringify(cart))
    displayCart()
}