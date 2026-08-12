const ordersContainer =
    document.getElementById(
        "ordersContainer"
    );


async function loadOrders() {

    const token =
        localStorage.getItem("token");

    if (!token) {

        ordersContainer.innerHTML = `
            <p>
                Please
                <a href="login.html">
                    login
                </a>
                to view your orders.
            </p>
        `;

        return;
    }


    try {

        const response =
            await fetch(
                `${API_URL}/orders/my-orders`,
                {
                    headers: getHeaders()
                }
            );


        const orders =
            await response.json();


        if (!response.ok) {

            ordersContainer.innerHTML =
                `<p>${orders.message}</p>`;

            return;
        }


        if (orders.length === 0) {

            ordersContainer.innerHTML = `
                <div class="empty-cart">

                    <h2>
                        No orders yet
                    </h2>

                    <a href="index.html">
                        Start Shopping
                    </a>

                </div>
            `;

            return;
        }


        ordersContainer.innerHTML = "";


        orders.forEach(order => {

            const div =
                document.createElement("div");

            div.className =
                "order-card";


            let itemsHTML = "";


            order.items.forEach(item => {

                itemsHTML += `

                    <div class="order-item">

                        <img
                            src="${item.image}"
                            alt="${item.name}"
                        >

                        <div>

                            <h3>
                                ${item.name}
                            </h3>

                            <p>
                                Quantity:
                                ${item.quantity}
                            </p>

                            <p>
                                ₹${item.price}
                            </p>

                        </div>

                    </div>

                `;
            });


            div.innerHTML = `

                <div class="order-header">

                    <h2>
                        Order #${order._id}
                    </h2>

                    <span>
                        ${order.status}
                    </span>

                </div>

                ${itemsHTML}

                <h3>
                    Total:
                    ₹${order.totalAmount}
                </h3>

                <p>
                    Ordered:
                    ${new Date(
                        order.createdAt
                    ).toLocaleDateString()}
                </p>

            `;


            ordersContainer.appendChild(div);

        });


    } catch (error) {

        console.error(error);

        ordersContainer.innerHTML =
            "<p>Unable to load orders.</p>";
    }
}


loadOrders();