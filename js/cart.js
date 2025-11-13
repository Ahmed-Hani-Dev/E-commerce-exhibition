let currentUser = localStorage.getItem("currentUser");


if (!currentUser) {
  window.location.href = "./login.html";
}


let cart = JSON.parse(localStorage.getItem("cart_" + currentUser)) || [];  // cart_ahmed@gmail.com


function saveCart() {
  localStorage.setItem("cart_" + currentUser, JSON.stringify(cart));
  updateCartCount();
}


function updateCartCount() {
  let count = 0;
  for (let i = 0; i < cart.length; i++) {
    count += cart[i].qty;
  }
  let cartCountEl = document.getElementById("cartCount");
  if (cartCountEl) {
    cartCountEl.textContent = count;
  }
}


function addToCart(name, price, image) {
  let found = false;
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].name === name) {
      cart[i].qty++;
      found = true;
      break;
    }
  }
  if (!found) {
    cart.push({ name, price: parseFloat(price), image, qty: 1 });
  }
  saveCart();
  renderCart();
}


  function renderCart() {
  let container = document.getElementById("cartItems");
  container.innerHTML = "";

  for (let i = 0; i < cart.length; i++) {
    (function (item, index) {
      let div = document.createElement("div");
      div.className = "cart-item";

      let img = document.createElement("img");
      img.src = item.image;
      img.alt = item.name;

      let details = document.createElement("div");
      details.className = "cart-details";
      details.innerHTML = `<h4>${item.name}</h4><p>$${(item.price * item.qty).toFixed(2)}</p>`; // tofixed (4.00)

      let qtyBox = document.createElement("div");
      qtyBox.className = "cart-qty";

      let minusBtn = document.createElement("button");
      minusBtn.textContent = "−";
      minusBtn.onclick = function () {
        if (item.qty > 1) {
          item.qty--;
        } else {
          cart.splice(index, 1);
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
        cart.splice(index, 1); // splice => remove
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
    })(cart[i], i);  // object of item (name -price - qty) , index
  }

  // Scroll cart
    container.style.maxHeight = "400px";
    container.style.overflowY = "auto";

  // update cart count when increasing
    updateCartCount();
}

// open cart
  document.getElementById("cartBtn").addEventListener("click", function () {
  document.getElementById("cartBox").style.display = "block";
  renderCart();
});

//close cart
  document.getElementById("closeCart").addEventListener("click", function () {
  document.getElementById("cartBox").style.display = "none";
});


renderCart();
updateCartCount();
