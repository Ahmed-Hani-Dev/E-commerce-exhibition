const product = JSON.parse(localStorage.getItem("productDetails"));

if (product) {
  const imgSrc = product.img || product.image; 
  let priceHtml = "";

  if (product.old_price) {
    priceHtml = `
      <span class="old-price">$${product.old_price}</span>
      <span class="product-price">$${product.price}</span>
    `;
  } else {
    priceHtml = `<span class="product-price">$${product.price}</span>`;
  }

  document.getElementById("productBox").innerHTML = `
    <img src="${imgSrc}" alt="${product.name}">
    <h2>${product.name}</h2>
    <p>${product.description || ""}</p>
    <div>${priceHtml}</div>
    <div class="btn-group">
     <button class="btn-back" onclick="window.location.href='home.html'">⬅ Back</button>
      
      <button class="btn-add" onclick="addToCart('${product.name}', ${product.price}, '${imgSrc}')">Add to Cart</button>
      
    </div>
  `;
} else {
  document.getElementById("productBox").innerHTML = "<p>No product selected!</p>";
}







// cart
function renderCart() {
  let currentUser = localStorage.getItem("currentUser");
  let cart = JSON.parse(localStorage.getItem("cart_" + currentUser)) || [];
  let container = document.getElementById("cartItems");

  container.innerHTML = "";

  if (cart.length === 0) {
    container.innerHTML = "<p>Your cart is empty!</p>";
  } else {
   for (let i = 0; i < cart.length; i++) {
  let item = cart[i];


  let div = document.createElement("div");
  div.className = "cart-item";


  let img = document.createElement("img");
  img.src = item.image;
  img.alt = item.name;


  let details = document.createElement("div");
  details.className = "cart-details";
  details.innerHTML = `<h4>${item.name}</h4><p>$${(item.price * item.qty).toFixed(2)}</p>`;

  
  let qtyBox = document.createElement("div");
  qtyBox.className = "cart-qty";


  let minusBtn = document.createElement("button");
  minusBtn.textContent = "−";
  minusBtn.onclick = function () {
    if (item.qty > 1) {
      item.qty--;
    } else {
      cart.splice(i, 1); 
    }
    saveCart();
    renderCart();
  };


  let qtyInput = document.createElement("input");
  qtyInput.type = "text";
  qtyInput.value = item.qty;
  qtyInput.readOnly = true;


  let plusBtn = document.createElement("button");
  plusBtn.textContent = "+";
  plusBtn.onclick = function () {
    item.qty++;
    saveCart();
    renderCart();
  };


  let removeBtn = document.createElement("button");
  removeBtn.className = "remove-btn";
  removeBtn.innerHTML = "🗑️";
  removeBtn.onclick = function () {
    cart.splice(i, 1);
    saveCart();
    renderCart();
  };

 
  qtyBox.appendChild(minusBtn);
  qtyBox.appendChild(qtyInput);
  qtyBox.appendChild(plusBtn);
  qtyBox.appendChild(removeBtn);

  div.appendChild(img);
  div.appendChild(details);
  div.appendChild(qtyBox);

  container.appendChild(div);
}

  }

  // Scroll cart
    container.style.maxHeight = "400px";
    container.style.overflowY = "auto";

  updateCartCount();
}

// change qty
function changeQty(index, delta) {
  let currentUser = localStorage.getItem("currentUser");
  let cart = JSON.parse(localStorage.getItem("cart_" + currentUser)) || [];
  if (!cart[index]) return;

  cart[index].qty += delta;
  if (cart[index].qty <= 0) cart.splice(index, 1);

  localStorage.setItem("cart_" + currentUser, JSON.stringify(cart));
  renderCart();
}

// remove product
function removeItem(index) {
  let currentUser = localStorage.getItem("currentUser");
  let cart = JSON.parse(localStorage.getItem("cart_" + currentUser)) || [];

  cart.splice(index, 1);

  localStorage.setItem("cart_" + currentUser, JSON.stringify(cart));
  renderCart();
}

// update count
function updateCartCount() {
  let currentUser = localStorage.getItem("currentUser");
  let cart = JSON.parse(localStorage.getItem("cart_" + currentUser)) || [];

  let count = cart.reduce((sum, item) => sum + item.qty, 0);

  let cartCount = document.getElementById("cartCount");
  if (cartCount) {
    cartCount.textContent = count;
  }
}

// open cart
document.getElementById("cartBtn").addEventListener("click", function () {
  document.getElementById("cartModal").style.display = "block";
  renderCart();
});

// closs cart
document.querySelector("#cartModal .close-btn").addEventListener("click", function () {
  document.getElementById("cartModal").style.display = "none";
});

// 
renderCart();
updateCartCount();
