const productDetails =
    document.getElementById("productDetails");

const params =
    new URLSearchParams(window.location.search);

const productId =
    params.get("id");


async function loadProduct() {

    try {

        const response =
            await fetch(
                `${API_URL}/products/${productId}`
            );

        const product =
            await response.json();

        productDetails.innerHTML = `

            <img
                src="${product.image}"
                alt="${product.name}"
            >

            <div>

                <h1>
                    ${product.name}
                </h1>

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

                <button
                    onclick='addProductToCart(${JSON.stringify(product)})'
                >
                    Add to Cart
                </button>

            </div>

        `;

    } catch (error) {

        productDetails.innerHTML =
            "<p>Product not found.</p>";

    }
}


function addProductToCart(product) {

    let cart =
        JSON.parse(localStorage.getItem("cart")) || [];

    const existing =
        cart.find(
            item => item._id === product._id
        );

    if (existing) {

        existing.quantity++;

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

    alert("Added to cart!");

    window.location.href = "cart.html";
}


loadProduct();