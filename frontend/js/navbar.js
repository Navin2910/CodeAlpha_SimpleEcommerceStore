const loginLink = document.getElementById("loginLink");
const logoutBtn = document.getElementById("logoutBtn");

const token = localStorage.getItem("token");

if (token) {
    // User is logged in
    if (loginLink) {
        loginLink.style.display = "none";
    }

    if (logoutBtn) {
        logoutBtn.style.display = "inline-block";
    }

} else {
    // User is not logged in
    if (loginLink) {
        loginLink.style.display = "inline-block";
    }

    if (logoutBtn) {
        logoutBtn.style.display = "none";
    }
}


if (logoutBtn) {

    logoutBtn.addEventListener("click", () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        alert("Logged out successfully!");

        window.location.href = "index.html";
    });
}