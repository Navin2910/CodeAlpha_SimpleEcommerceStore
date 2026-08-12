const productsContainer =
    document.getElementById("productsContainer");


async function loadProducts() {

    try {

        console.log("Loading products...");

        const response =
            await fetch("/api/products");

        console.log("Response status:", response.status);

        if (!response.ok) {
            throw new Error("Failed to fetch products");
        }

        const products =
            await response.json();

        console.log("Products:", products);

        productsContainer.innerHTML = "";

        if (!products || products.length === 0) {

            productsContainer.innerHTML = `
                <div class="empty-cart">
                    <h2>No products available</h2>
                </div>
            `;

            return;
        }


        products.forEach(product => {

            const card =
                document.createElement("div");

            card.className = "product-card";


            card.innerHTML = `

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    onerror="this.src='https://via.placeholder.com/400x300?text=No+Image'"
                >

                <div class="product-info">

                    <h3>
                        ${product.name}
                    </h3>

                    <p>
                        ${product.description}
                    </p>

                    <h2>
                        ₹${product.price}
                    </h2>

                    <p>
                        Category:
                        ${product.category}
                    </p>

                    <p>
                        Stock:
                        ${product.stock}
                    </p>

                    <div class="product-buttons">

                        <a
                            href="product.html?id=${product._id}"
                            class="details-btn"
                        >
                            View Details
                        </a>

                        <button
                            onclick="addToCart('${product._id}')"
                        >
                            Add to Cart
                        </button>

                    </div>

                </div>
            `;


            productsContainer.appendChild(card);

        });

    } catch (error) {

        console.error(
            "Product loading error:",
            error
        );

        productsContainer.innerHTML = `
            <div class="empty-cart">

                <h2>
                    Unable to load products
                </h2>

                <p>
                    Please check the browser console.
                </p>

            </div>
        `;
    }
}


async function addToCart(productId) {

    try {

        const response =
            await fetch(
                `/api/products/${productId}`
            );

        const product =
            await response.json();


        let cart =
            JSON.parse(
                localStorage.getItem("cart")
            ) || [];


        const existingProduct =
            cart.find(
                item => item._id === product._id
            );


        if (existingProduct) {

            existingProduct.quantity++;

        } else {

            cart.push({
                ...product,
                quantity: 1
            });

        }


        localStorage.setItem(
            "cart",
            JSON.stringify(cart)
        );


        updateCartCount();

        alert(
            `${product.name} added to cart!`
        );

    } catch (error) {

        console.error(
            "Cart error:",
            error
        );

        alert(
            "Unable to add product to cart."
        );
    }
}


function updateCartCount() {

    const cart =
        JSON.parse(
            localStorage.getItem("cart")
        ) || [];


    const count =
        cart.reduce(
            (total, item) =>
                total + item.quantity,
            0
        );


    const cartCount =
        document.getElementById(
            "cartCount"
        );


    if (cartCount) {

        cartCount.textContent =
            count;
    }
}


loadProducts();

updateCartCount();