var favorites = JSON.parse(localStorage.getItem("favorites")) || [];
var favCards = document.querySelector(".favCards");
var noFav = document.querySelector(".noFav");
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
function displayFavorites() {
  if (favorites.length === 0) {
    favCards.innerHTML = "";
    noFav.innerHTML = "No favorite products yet";
    return;
  }

  noFav.innerHTML = "";
  var cartona = "";
  for (var i = 0; i < favorites.length; i++) {
    var product = products.find(function (p) {
      return p.id === Number(favorites[i]);
    });

    cartona += `
      <div class="card" style="height:330px" >
        <img src="${product.image}" alt="Product" />
        <div class="details">
          <h3>${product.title}</h3>
          <p>${product.price}</p>
          <button class="removeBtn" onclick="removeFav(${product.id})" >Remove</button>
        </div>
      </div>
    `;
  }

  favCards.innerHTML = cartona;
}

displayFavorites();


function removeFav(id) {
  console.log(id);
  favorites = favorites.filter(function (ele) {
    return Number(ele) !== id;
  });
  localStorage.setItem("favorites", JSON.stringify(favorites));
  displayFavorites();
}
