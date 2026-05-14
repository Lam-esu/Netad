document
    .getElementById("loginForm")
    .addEventListener("submit", async (e) => {

        e.preventDefault();

        const username = document.getElementById("username").value;
        const password = document.getElementById("password").value;

        console.log("Login Attempt:", username);

        // Backend API will be connected later

        window.location.href = "dashboard.html";
});