const token = localStorage.getItem("token");


// Check login
if (!token) {

    alert("Please login first.");

    window.location.href = "login.html";
}


// Load all orders
async function loadOrders() {

    const container =
        document.getElementById("ordersContainer");

    try {

        const response = await fetch(
            "/api/admin/orders",
            {
                method: "GET",

                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );


        if (response.status === 403) {

            container.innerHTML = `
                <div class="error">
                    ❌ You are not an admin.
                </div>
            `;

            return;
        }


        if (!response.ok) {

            throw new Error(
                "Failed to load orders"
            );
        }


        const orders =
            await response.json();


        if (orders.length === 0) {

            container.innerHTML = `
                <div class="loading">
                    No orders found.
                </div>
            `;

            return;
        }


        container.innerHTML = `

            <table class="order-table">

                <thead>

                    <tr>

                        <th>Order ID</th>
                        <th>User</th>
                        <th>Total</th>
                        <th>Status</th>
                        <th>Date</th>

                    </tr>

                </thead>

                <tbody>

                    ${orders.map(order => `

                        <tr>

                            <td>
                                ${order._id.substring(0, 8)}
                            </td>

                            <td>
                                ${order.user?.name || "Unknown"}
                                <br>
                                ${order.user?.email || ""}
                            </td>

                            <td>
                                ₹${order.totalAmount}
                            </td>

                            <td>

                                <select
                                    class="status-select"
                                    onchange="updateStatus(
                                        '${order._id}',
                                        this.value
                                    )"
                                >

                                    <option
                                        value="Processing"
                                        ${order.status === "Processing" ? "selected" : ""}
                                    >
                                        Processing
                                    </option>

                                    <option
                                        value="Shipped"
                                        ${order.status === "Shipped" ? "selected" : ""}
                                    >
                                        Shipped
                                    </option>

                                    <option
                                        value="Delivered"
                                        ${order.status === "Delivered" ? "selected" : ""}
                                    >
                                        Delivered
                                    </option>

                                    <option
                                        value="Cancelled"
                                        ${order.status === "Cancelled" ? "selected" : ""}
                                    >
                                        Cancelled
                                    </option>

                                </select>

                            </td>

                            <td>
                                ${new Date(
                                    order.createdAt
                                ).toLocaleDateString()}
                            </td>

                        </tr>

                    `).join("")}

                </tbody>

            </table>

        `;

    } catch (error) {

        console.error(error);

        container.innerHTML = `
            <div class="error">
                ❌ ${error.message}
            </div>
        `;
    }
}


// Update order status
async function updateStatus(orderId, status) {

    try {

        const response = await fetch(
            `/api/admin/orders/${orderId}`,
            {
                method: "PUT",

                headers: {
                    "Content-Type": "application/json",

                    "Authorization":
                        `Bearer ${token}`
                },

                body: JSON.stringify({
                    status
                })
            }
        );


        const data =
            await response.json();


        if (!response.ok) {

            throw new Error(
                data.message ||
                "Failed to update status"
            );
        }


        alert(
            "Order status updated successfully!"
        );


        loadOrders();

    } catch (error) {

        alert(error.message);

    }
}


// Logout
function adminLogout() {

    localStorage.removeItem("token");

    localStorage.removeItem("user");

    window.location.href = "login.html";
}


// Load orders
loadOrders();