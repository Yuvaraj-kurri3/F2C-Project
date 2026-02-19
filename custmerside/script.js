  // find item with name
  function findItem() {
    // Get the user input
    let userInput = document.getElementById('item_name').value.toLowerCase();

    // Get all product names and their parent elements
    let items = document.querySelectorAll('.rices .item1');
    let found = false;
    if (!userInput.trim()) {
    alert("Please enter");
}else{
    items.forEach(item => {
        let productName = item.querySelector('h3').textContent.toLowerCase();
      
        // Check if product name matches user input
        if (productName.includes(userInput)) {
            found = true;
            item.style.border = "2px solid green"; // Highlight the product with a green border
            item.scrollIntoView({ behavior: "smooth", block: "center" }); 
        } else {
            item.style.border = "none"; // Reset border if not matched
        }
    });
}

    if (found) {
        alert("Product found!");
    } else {
        alert("Product not available.");
    }
}
//displaying the cart items list
    let cart = [];

    document.querySelectorAll("#adt").forEach(button => {
        button.addEventListener("click", () => {
            const itemElement = button.parentElement;
            const name = itemElement.querySelector("#i1_name").textContent;
            const priceText = itemElement.querySelector("#price").textContent;
            const price = parseFloat(priceText.replace(/\D/g, ''));
            
            addToCart(name, price);
        });
    });
    
    function addToCart(name, price) {
        let existingItem = cart.find(item => item.name === name);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ name, price, quantity: 1 });
        }
    
        updateCartDisplay();
        alert(`${name} added to cart!`);
    }
    
    function updateCartDisplay() {
        const cartList = document.getElementById("cart-items");
        const cartCount = document.getElementById("cart-count");
        
        cartList.innerHTML = "";
        cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
        
        cart.forEach(item => {
            let listItem = document.createElement("li");
            listItem.textContent = `${item.name} - Rs.${item.price} x ${item.quantity}`;
            cartList.appendChild(listItem);
        });
    }
    
    document.getElementById("view-cart-btn").addEventListener("click", () => {
        document.getElementById("cart").classList.toggle("hidden");
    });
    
    document.getElementById("view-cart-btn").addEventListener("click", () => {
        document.getElementById("cart").classList.toggle("show");0
    });
    document.getElementById("cart").addEventListener("mouseout", () => {
        document.getElementById("cart").classList.toggle("hidden");
        document.getElementById("cart").classList.toggle("show");
    });
    document.getElementById("cart").addEventListener("click", () => {
        document.getElementById("cart").classList.toggle("hidden");
        document.getElementById("cart").classList.toggle("show");
    });
    