const cartItemsContainer = document.getElementById("cart-items");
const totalDisplay = document.getElementById("cart-total");
const paymentForm = document.getElementById("payment-form");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderCart() {

    cartItemsContainer.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {

        total += item.price * item.quantity;

        const div = document.createElement("div");
        div.classList.add("cart-item");

        div.innerHTML = `
            <div>
                <h4>${item.name}</h4>
                <p>$${item.price.toLocaleString()}</p>
                <small>Qty: ${item.quantity}</small>
            </div>
            <div>
                <button onclick="increase(${index})">+</button>
                <button onclick="decrease(${index})">-</button>
                <button onclick="removeItem(${index})">Remove</button>
            </div>
        `;

        cartItemsContainer.appendChild(div);
    });

    totalDisplay.textContent = "Total: $" + total.toLocaleString();
}

function increase(index){
    cart[index].quantity++;
    updateCart();
}

function decrease(index){
    if(cart[index].quantity > 1){
        cart[index].quantity--;
    }
    updateCart();
}

function removeItem(index){
    cart.splice(index,1);
    updateCart();
}

function updateCart(){
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
}

paymentForm.addEventListener("submit", function(e){
    e.preventDefault();

    if(cart.length === 0){
        alert("Your cart is empty!");
        return;
    }

    alert("Payment Successful! Thank you for choosing Adam Motors 🚗");

    localStorage.removeItem("cart");
    window.location.href = "index.html";
});

renderCart();