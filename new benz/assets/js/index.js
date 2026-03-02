// =========================
// MOBILE MENU TOGGLE
// =========================
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});


// =========================
// CAROUSEL FUNCTIONALITY (Fixed Bounds)
// =========================
const track = document.querySelector(".carousel-track");
const leftBtn = document.querySelector(".carousel-btn.left");
const rightBtn = document.querySelector(".carousel-btn.right");
const cards = document.querySelectorAll(".car-card");

let currentIndex = 0;

function updateCarousel() {
    const containerWidth = document.querySelector(".carousel-container").offsetWidth;
    const cardWidth = cards[0].offsetWidth + 30; // card width + gap/margin
    const maxIndex = Math.max(cards.length - Math.floor(containerWidth / cardWidth), 0);

    // clamp currentIndex
    if (currentIndex < 0) currentIndex = 0;
    if (currentIndex > maxIndex) currentIndex = maxIndex;

    track.style.transform = `translateX(-${cardWidth * currentIndex}px)`;
}

// Right arrow
rightBtn.addEventListener("click", () => {
    currentIndex++;
    updateCarousel();
});

// Left arrow
leftBtn.addEventListener("click", () => {
    currentIndex--;
    updateCarousel();
});

// Recalculate carousel on window resize
window.addEventListener("resize", updateCarousel);
updateCarousel();


// =========================
// ADD TO CART + REDIRECT
// =========================
const cartCount = document.getElementById("cart-count");
const addToCartButtons = document.querySelectorAll(".add-to-cart");

let count = JSON.parse(localStorage.getItem("cart"))?.reduce((acc, item) => acc + item.quantity, 0) || 0;
cartCount.textContent = count;

addToCartButtons.forEach(button => {
    button.addEventListener("click", (e) => {
        const card = e.target.closest(".car-card");

        const car = {
            name: card.dataset.name,
            price: Number(card.dataset.price),
            image: card.querySelector("img").src,
            quantity: 1
        };

        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        // Check if car already in cart
        const existing = cart.find(item => item.name === car.name);
        if (existing) {
            existing.quantity++;
        } else {
            cart.push(car);
        }

        localStorage.setItem("cart", JSON.stringify(cart));

        // Update cart count in nav
        count = cart.reduce((acc, item) => acc + item.quantity, 0);
        cartCount.textContent = count;

        // Redirect to cart page
        window.location.href = "cart.html";
    });
});


// =========================
// SMOOTH SCROLL FOR NAV LINKS
// =========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        target.scrollIntoView({ behavior: "smooth" });
        navLinks.classList.remove("active");
    });
});