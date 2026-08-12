const checkoutForm =
    document.getElementById("checkoutForm");


checkoutForm.addEventListener(
    "submit",
    async (event) => {

        event.preventDefault();

        const token =
            localStorage.getItem("token");

        if (!token) {

            alert("Please login first.");

            window.location.href =
                "login.html";

            return;
        }


        const cart =
            JSON.parse(
                localStorage.getItem("cart")
            ) || [];


        if (cart.length === 0) {

            alert("Your cart is empty.");

            window.location.href =
                "cart.html";

            return;
        }


        const shippingAddress = {

            fullName:
                document.getElementById(
                    "fullName"
                ).value,

            address:
                document.getElementById(
                    "address"
                ).value,

            city:
                document.getElementById(
                    "city"
                ).value,

            state:
                document.getElementById(
                    "state"
                ).value,

            pincode:
                document.getElementById(
                    "pincode"
                ).value,

            phone:
                document.getElementById(
                    "phone"
                ).value
        };


        const items =
            cart.map(item => ({

                product: item._id,

                quantity: item.quantity

            }));


        try {

            const response =
                await fetch(
                    `${API_URL}/orders`,
                    {
                        method: "POST",

                        headers: getHeaders(),

                        body: JSON.stringify({
                            items,
                            shippingAddress
                        })
                    }
                );


            const data =
                await response.json();


            const message =
                document.getElementById(
                    "checkoutMessage"
                );

            message.textContent =
                data.message;


            if (response.ok) {

                localStorage.removeItem(
                    "cart"
                );

                alert(
                    "Order placed successfully!"
                );

                window.location.href =
                    "orders.html";
            }

        } catch (error) {

            console.error(error);

            alert(
                "Unable to place order."
            );
        }
    }
);