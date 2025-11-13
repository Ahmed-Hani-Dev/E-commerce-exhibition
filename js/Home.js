var xhr = new XMLHttpRequest();
xhr.open("GET", "./products.json", true);
xhr.onreadystatechange = function () {
  if (xhr.readyState === 4 && xhr.status === 200) {
    var data = JSON.parse(xhr.responseText);
    var container = document.getElementById("data-container");

   // Cart data


    function renderProducts(products) {
      container.innerHTML = "";
      products.forEach(function (item) {
        var card = document.createElement("div");
        card.className = "card";

        var img = document.createElement("img");
        img.src = item.img;
        img.alt = item.name;

        var title = document.createElement("h3");
        title.textContent = item.name;

        var desc = document.createElement("p");
        desc.textContent = item.description;

        var priceDiv = document.createElement("div");
        priceDiv.className = "price";
        
        if (item.old_price) {
          var oldPrice = document.createElement("span");
          oldPrice.className = "old-price";
          oldPrice.textContent = item.old_price + " $";

          var newPrice = document.createElement("span");
          newPrice.className = "new-price";
          newPrice.textContent = item.price + " $";

          priceDiv.appendChild(oldPrice);
          priceDiv.appendChild(newPrice);
        } else {
          var newPrice = document.createElement("span");
          newPrice.className = "new-price";
          newPrice.textContent = item.price + " $";
          priceDiv.appendChild(newPrice);
        }
        // Add to Cart button
        var btn = document.createElement("button");
        btn.textContent = "Add to Cart";
        btn.classList.add("add-to-cart");
        // Connect the button to the card
        btn.onclick = (function (product) {
          return function () {
            addToCart(product.name, product.price, product.img);
          };
        })(item);
        btn.dataset.id = item.id;

        // View Product
       var viewBtn = document.createElement("button");
       viewBtn.textContent = "View Product";
       viewBtn.onclick = (function (product) {
        return function () {
  
    localStorage.setItem("productDetails", JSON.stringify(product));
  
    window.location.href = "product.html";
   };
    })(item);



card.appendChild(img);
card.appendChild(title);
card.appendChild(desc);
card.appendChild(priceDiv);
card.appendChild(btn);
card.appendChild(viewBtn);


        container.appendChild(card);
      });
    }

    // render all products initially
    renderProducts(data);

    // search filter
    document.getElementById("searchBtn").addEventListener("click", function() {
      var keyword = document.getElementById("searchInput").value.toLowerCase();
      var filtered = data.filter(p => p.name.toLowerCase().includes(keyword));
      renderProducts(filtered);
    });

    // optional: live search
    document.getElementById("searchInput").addEventListener("input", function() {
      var keyword = this.value.toLowerCase();
      var filtered = data.filter(p => p.name.toLowerCase().includes(keyword));
      renderProducts(filtered);
    });
  }
};
xhr.send();
