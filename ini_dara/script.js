// Sample users for testing (only set once)
if (!localStorage.getItem("users")) {
    const defaultUsers = [
        { id: 1, email: "manager@todo.com", password: "12345", role_id: 1 },
        { id: 2, email: "employee@todo.com", password: "12345", role_id: 2 }
    ];
    localStorage.setItem("users", JSON.stringify(defaultUsers));
}

document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("form");

    // Add a login button dynamically
    const loginBtn = document.createElement("button");
    loginBtn.textContent = "Login";
    form.appendChild(loginBtn);

    // Error message element
    const errorMsg = document.createElement("div");
    errorMsg.className = "error-msg";
    form.appendChild(errorMsg);

    form.addEventListener("submit", function(e) {
        e.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        const users = JSON.parse(localStorage.getItem("users")) || [];
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            // Save logged in user
            localStorage.setItem("currentUser", JSON.stringify(user));

            // Redirect based on role
            if (user.role_id === 1) {
                alert("Login successful! Redirecting to Manager Dashboard...");
                window.location.href = "manager.html"; // Create manager.html
            } else if (user.role_id === 2) {
                alert("Login successful! Redirecting to Employee Dashboard...");
                window.location.href = "employee.html"; // Create employee.html
            }
        } else {
            errorMsg.textContent = "Invalid email or password.";
        }
    });
});
