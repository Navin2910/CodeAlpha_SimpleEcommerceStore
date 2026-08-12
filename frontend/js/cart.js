const cartContainer =
    document.getElementById("cartContainer");


function loadCart() {

    const cart =
        JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {

        cartContainer.innerHTML = `
            <div class="empty-cart">
                <h2>Your cart is empty</h2>
                <a href="index.html">
                    Continue Shopping
                </a>
            </div>
        `;

        return;
    }

    let total = 0;

    cartContainer.innerHTML = "";

    cart.forEach((item, index) => {

        const itemTotal =
            item.price * item.quantity;

        total += itemTotal;

        const div =
            document.createElement("div");

        div.className = "cart-item";

        div.innerHTML = `

            <img
                src="${item.image}"
                alt="${item.name}"
            >

            <div class="cart-info">

                <h3>
                    ${item.name}
                </h3>

                <p>
                    ₹${item.price}
                </p>

                <div class="quantity">

                    <button
                        onclick="decreaseQuantity(${index})"
                    >
                        -
                    </button>

                    <span>
                        ${item.quantity}
                    </span>

                    <button
                        onclick="increaseQuantity(${index})"
                    >
                        +
                    </button>

                </div>

                <p>
                    Total:
                    ₹${itemTotal}
                </p>

                <button
                    onclick="removeItem(${index})"
                    class="remove-btn"
                >
                    Remove
                </button>

            </div>
        `;

        cartContainer.appendChild(div);
    });


    const summary =
        document.createElement("div");

    summary.className = "cart-summary";

    summary.innerHTML = `

        <h2>
            Cart Total: ₹${total}
        </h2>

        <button
            onclick="checkout()"
        >
            Proceed to Checkout
        </button>
    `;

    cartContainer.appendChild(summary);
}


function increaseQuantity(index) {

    const cart =
        JSON.parse(localStorage.getItem("cart"));

    cart[index].quantity++;

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    loadCart();
}


function decreaseQuantity(index) {

    const cart =
        JSON.parse(localStorage.getItem("cart"));

    if (cart[index].quantity > 1) {

        cart[index].quantity--;

    } else {

        cart.splice(index, 1);

    }

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    loadCart();
}


function removeItem(index) {

    const cart =
        JSON.parse(localStorage.getItem("cart"));

    cart.splice(index, 1);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    loadCart();
}


function checkout() {

    const token =
        localStorage.getItem("token");

    if (!token) {

        alert("Please login first.");

        window.location.href =
            "login.html";

        return;
    }

    window.location.href =
        "checkout.html";
}


loadCart();