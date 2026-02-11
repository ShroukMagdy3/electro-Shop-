var cards = document.querySelector(".cards");
var searchInput = document.querySelector("input")
var favorites = JSON.parse(localStorage.getItem("favorites")) || [];
var cart = JSON.parse(localStorage.getItem("cart")) || [];
var titleNav = document.querySelector(".titleNav");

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

function displayProduct(products){
  var cartona =``;
   for (var i = 0; i < products.length; i++) {
    cartona += `
      <div class="card">
        <img src="${products[i].image}" alt="Product" />
        <div class="details">
          <h3>${products[i].title}</h3>
          <p>${products[i].price}</p>
          <button onclick="addToCart(${products[i].id})">Add To Cart</button>
          <button class="heart" onclick="addToFav(${products[i].id})" >🤍</button>
        </div>
      </div>
    `;
  }
    cards.innerHTML = cartona;

}
displayProduct(products);


searchInput.addEventListener("keyup", function () {
   searchResult = products.filter(function (e) {
    return e.title.toLowerCase().includes(searchInput.value.toLowerCase());
  });
  displayProduct(searchResult);
});


function addToFav(id){
  if(!favorites.includes(id)){
    favorites.push(id);
    localStorage.setItem("favorites", JSON.stringify(favorites));
    alert("Added to favorites ");
  }else{
    alert("Already in favorite")
  }
}


function addToCart(id) {
  var item = cart.find(function (el) {
    return el.id === id;
  });

  if (item) {
    item.qty++;
  } else {
    cart.push({ id: id, qty: 1 });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to cart");
}