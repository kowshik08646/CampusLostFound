
const token = localStorage.getItem("token");
const user = JSON.parse(localStorage.getItem("user") || "null");

if (!token || !user) {
    window.location.href = "login.html";
}

const params = new URLSearchParams(window.location.search);
const type = params.get("type") === "found" ? "found" : "lost";

document.getElementById("formTitle").textContent =
    type === "lost" ? "Report Lost Item" : "Report Found Item";

document.getElementById("reportForm").addEventListener("submit", async (event) => {
    event.preventDefault();

    const message = document.getElementById("message");
    message.textContent = "Submitting report...";

    const itemData = {
        name: document.getElementById("name").value.trim(),
        category: document.getElementById("category").value,
        location: document.getElementById("location").value.trim(),
        date: document.getElementById("date").value,
        description: document.getElementById("description").value.trim(),
        image: document.getElementById("image").value.trim(),
        type
    };

    try {
        const response = await fetch("http://localhost:5000/api/items", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify(itemData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Report submission failed");
        }

        message.textContent = "Item reported successfully!";
        message.style.color = "green";

        document.getElementById("reportForm").reset();

        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 1500);

    } catch (error) {
        message.textContent = error.message;
        message.style.color = "red";
    }
});
