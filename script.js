console.log("Welcome to Minishop!");

/*
const productName = "Headphones";
const price = 799;
let quantity = 0;
let totalAmount = price * quantity;

console.log(productName);
console.log(price);
console.log(quantity);
console.log(totalAmount);

console.log(typeof productName);
console.log(typeof price);
console.log(typeof quantity);
console.log(typeof totalAmount);

let isAvailable = true;

console.log(typeof isAvailable);
*/


// Local Storage

let savedCart = {};

try
{
    savedCart = JSON.parse(localStorage.getItem("minishopCart")) || {};
}
catch
{
    savedCart = {};
}


// Products

const products = [];

document.querySelectorAll(".product").forEach(function(card)
{
    const productName = card.querySelector("h3").textContent;

    const price = Number(card.dataset.price);

    const productId = card.dataset.id;

    const maxQuantity = Number(card.dataset.max);

    let quantity = savedCart[productId];

    if (!Number.isInteger(quantity))
    {
        quantity = 0;
    }

    if (quantity < 0)
    {
        quantity = 0;
    }

    if (quantity > maxQuantity)
    {
        quantity = maxQuantity;
    }

    products.push(
    {
        name: productName,
        price: price,
        id: productId,
        quantity: quantity,
        max: maxQuantity,
        card: card
    });
});


// Save Cart

function saveCart()
{
    const cartData = {};

    products.forEach(function(product)
    {
        cartData[product.id] = product.quantity;
    });

    try
    {
        localStorage.setItem("minishopCart", JSON.stringify(cartData));
    }
    catch
    {
        console.log("Cart could not be saved.");
    }
}


// Update Cart

function updateCart(product)
{
    let totalAmount = product.price * product.quantity;

    const card = product.card;

    card.querySelector(".quantity").textContent = product.quantity;

    card.querySelector(".product-total").textContent =
        "Total: ₹" + totalAmount.toLocaleString("en-IN");

    if (product.quantity === 0)
    {
        card.querySelector(".add-button").hidden = false;

        card.querySelector(".quantity-controls").hidden = true;

        card.querySelector(".product-total").hidden = true;
    }
    else
    {
        card.querySelector(".add-button").hidden = true;

        card.querySelector(".quantity-controls").hidden = false;

        card.querySelector(".product-total").hidden = false;
    }

    if (product.quantity >= product.max)
    {
        card.querySelector(".plus-button").disabled = true;

        card.querySelector(".limit-message").hidden = false;
    }
    else
    {
        card.querySelector(".plus-button").disabled = false;

        card.querySelector(".limit-message").hidden = true;
    }
}


// Add To Cart

function addToCart(product)
{
    if (product.quantity < product.max)
    {
        product.quantity++;

        updateShop();
    }
}


// Remove From Cart

function removeFromCart(product)
{
    if (product.quantity > 0)
    {
        product.quantity--;

        updateShop();
    }
}


// Shopping Cart

function updateShoppingCart()
{
    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    let grandTotal = 0;

    let hasItems = false;

    products.forEach(function(product)
    {
        if (product.quantity > 0)
        {
            hasItems = true;

            let totalAmount = product.price * product.quantity;

            grandTotal = grandTotal + totalAmount;

            const item = document.createElement("li");

            item.textContent =
                product.name + " × " + product.quantity +
                " = ₹" + totalAmount.toLocaleString("en-IN");


            const removeButton = document.createElement("button");

            removeButton.textContent = "Remove";

            removeButton.addEventListener("click", function()
            {
                product.quantity = 0;

                updateShop();
            });

            item.appendChild(removeButton);

            cartItems.appendChild(item);
        }
    });

    document.getElementById("grandTotal").textContent =
        "Grand Total: ₹" + grandTotal.toLocaleString("en-IN");

    if (hasItems === true)
    {
        document.getElementById("cartDetails").hidden = false;

        document.getElementById("emptyCart").hidden = true;
    }
    else
    {
        document.getElementById("cartDetails").hidden = true;

        document.getElementById("emptyCart").hidden = false;
    }
}


// Update Complete Website

function updateShop()
{
    products.forEach(function(product)
    {
        updateCart(product);
    });

    updateShoppingCart();

    saveCart();

    document.getElementById("cartMessage").textContent = "";
}


// Product Event Listeners

products.forEach(function(product)
{
    const card = product.card;

    card.querySelector(".add-button").addEventListener("click", function()
    {
        addToCart(product);
    });

    card.querySelector(".plus-button").addEventListener("click", function()
    {
        addToCart(product);
    });

    card.querySelector(".minus-button").addEventListener("click", function()
    {
        removeFromCart(product);
    });
});


// Search Products

function searchProducts()
{
    const searchValue =
        document.getElementById("productSearch").value.trim().toLowerCase();

    let found = false;

    products.forEach(function(product)
    {
        if (product.name.toLowerCase().includes(searchValue))
        {
            product.card.hidden = false;

            found = true;
        }
        else
        {
            product.card.hidden = true;
        }
    });

    if (found === true)
    {
        document.getElementById("noProducts").hidden = true;
    }
    else
    {
        document.getElementById("noProducts").hidden = false;
    }
}


// Search Event Listeners

document.getElementById("productSearch").addEventListener("input", searchProducts);

document.getElementById("searchForm").addEventListener("submit", function(event)
{
    event.preventDefault();

    searchProducts();
});


// Clear Cart

function clearCart()
{
    products.forEach(function(product)
    {
        product.quantity = 0;
    });

    updateShop();
}

document.getElementById("clearCart").addEventListener("click", clearCart);


// Place Order

function placeOrder()
{
    let hasItems = false;

    products.forEach(function(product)
    {
        if (product.quantity > 0)
        {
            hasItems = true;
        }
    });

    if (hasItems === true)
    {
        clearCart();

        document.getElementById("cartMessage").textContent =
            "Demo order placed successfully!";
    }
}

document.getElementById("checkoutButton").addEventListener("click", placeOrder);


// Initial Website Load

updateShop();