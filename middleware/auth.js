
const API_URL = `${window.location.origin}/api/auth`;
async function sendRequest(endpoint, body) {
    let response;

    try {
        response = await fetch(`${API_URL}/${endpoint}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(body)
        });
    } catch (error) {
        throw new Error(
            "Unable to connect to server. Check your internet connection."
        );
    }

    let data;

    try {
        data = await response.json();
    } catch (error) {
        throw new Error("Invalid server response. Please try again.");
    }

    if (!response.ok) {
        throw new Error(
            data.message || `Request failed (${response.status})`
        );
    }

    return data;
}

// COMMON MESSAGE FUNCTION
function showMessage(element, text, color) {
    if (!element) return;

    element.textContent = text;
    element.style.color = color;
}

// REGISTER
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        const message = document.getElementById("message");
        const button = registerForm.querySelector(
            'button[type="submit"], input[type="submit"]'
        );

        if (!name || !email || !password) {
            showMessage(message, "Please fill in all fields.", "red");
            return;
        }

        if (password.length < 6) {
            showMessage(
                message,
                "Password must contain at least 6 characters.",
                "red"
            );
            return;
        }

        if (button) button.disabled = true;

        showMessage(message, "Registering...", "blue");

        try {
            const data = await sendRequest("register", {
                name,
                email,
                password
            });

            showMessage(
                message,
                data.message || "Registration successful! Please login.",
                "green"
            );

            registerForm.reset();

        } catch (error) {
            console.error("Registration Error:", error);
            showMessage(message, error.message, "red");

        } finally {
            if (button) button.disabled = false;
        }
    });
}

// LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        const message = document.getElementById("message");
        const button = loginForm.querySelector(
            'button[type="submit"], input[type="submit"]'
        );

        if (!email || !password) {
            showMessage(
                message,
                "Please enter your email and password.",
                "red"
            );
            return;
        }

        if (button) button.disabled = true;

        showMessage(message, "Logging in...", "blue");

        try {
            const data = await sendRequest("login", {
                email,
                password
            });

            if (!data.token || !data.user) {
                throw new Error("Invalid login response from server.");
            }

            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));

            showMessage(
                message,
                "Login successful! Redirecting...",
                "green"
            );

            window.setTimeout(() => {
                window.location.href = "dashboard.html";
            }, 1000);

        } catch (error) {
            console.error("Login Error:", error);
            showMessage(message, error.message, "red");

        } finally {
            if (button) button.disabled = false;
        }
    });
}
