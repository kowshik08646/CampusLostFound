
const API_URL = `${window.location.origin}/api`;

let allItems = [];

// GET AUTHENTICATION TOKEN
function getToken() {
    return localStorage.getItem("token");
}

// LOAD ALL ITEMS
async function loadAllItems() {
    const container = document.getElementById("itemsContainer");

    if (!container) return;

    container.innerHTML = "<p>Loading items...</p>";

    try {
        const response = await fetch(`${API_URL}/items`);

        if (!response.ok) {
            throw new Error("Unable to load items");
        }

        const data = await response.json();

        // IMPORTANT: Backend returns { count, items }
        allItems = data.items || [];

        filterItems();

    } catch (error) {
        console.error("Loading error:", error);

        container.innerHTML =
            "<p>Unable to load items. Please refresh the page.</p>";
    }
}

// FILTER ITEMS
function filterItems() {
    const searchInput = document.getElementById("searchInput");
    const categoryFilter = document.getElementById("categoryFilter");
    const typeFilter = document.getElementById("typeFilter");
    const sortFilter = document.getElementById("sortFilter");

    const search = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    const category = categoryFilter
        ? categoryFilter.value
        : "";

    const type = typeFilter
        ? typeFilter.value
        : "";

    let filteredItems = allItems.filter(item => {

        const matchesSearch =
            (item.name || "").toLowerCase().includes(search) ||
            (item.description || "").toLowerCase().includes(search) ||
            (item.location || "").toLowerCase().includes(search);

        const matchesCategory =
            !category || item.category === category;

        const matchesType =
            !type || item.type === type;

        return matchesSearch &&
               matchesCategory &&
               matchesType;
    });

    // SORT ITEMS
    if (sortFilter) {
        if (sortFilter.value === "newest") {
            filteredItems.sort(
                (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
            );
        } else if (sortFilter.value === "oldest") {
            filteredItems.sort(
                (a, b) => new Date(a.createdAt) - new Date(b.createdAt)
            );
        }
    }

    displayItems(filteredItems);
}

// DISPLAY ITEMS
function displayItems(items) {
    const container = document.getElementById("itemsContainer");

    if (!container) return;

    container.innerHTML = "";

    if (!items || items.length === 0) {
        container.innerHTML = "<p>No items found.</p>";
        return;
    }

    items.forEach(item => {
        const card = document.createElement("div");
        card.className = "item-card";

        const image = item.image
            ? `<img src="${escapeHTML(item.image)}" alt="Item image">`
            : "";

        const claimButton =
            item.type === "found" && item.status === "active"
                ? `<button class="claim-btn" data-id="${escapeHTML(item._id)}">Claim Item</button>`
                : "";

        card.innerHTML = `
            ${image}

            <div class="item-details">
                <h3>${escapeHTML(item.name)}</h3>

                <p><strong>Category:</strong>
                    ${escapeHTML(item.category)}</p>

                <p><strong>Description:</strong>
                    ${escapeHTML(item.description)}</p>

                <p><strong>Location:</strong>
                    ${escapeHTML(item.location)}</p>

                <p><strong>Type:</strong>
                    ${escapeHTML(item.type)}</p>

                <p><strong>Date:</strong>
                    ${item.date ? new Date(item.date).toLocaleDateString() : "Not specified"}</p>

                <p><strong>Status:</strong>
                    ${escapeHTML(item.status || "active")}</p>

                ${claimButton}
            </div>
        `;

        container.appendChild(card);
    });

    // CLAIM BUTTON EVENTS
    container.querySelectorAll(".claim-btn").forEach(button => {
        button.addEventListener("click", () => {
            submitClaim(button.dataset.id);
        });
    });
}

// ESCAPE HTML CONTENT
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

// SUBMIT CLAIM
async function submitClaim(itemId) {
    const token = getToken();

    if (!token) {
        alert("Please login before claiming an item.");
        window.location.href = "login.html";
        return;
    }

    const message = prompt(
        "Enter why you believe this item belongs to you:"
    );

    if (!message || !message.trim()) {
        alert("Please enter a claim message.");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/claims`, {
            method: "POST",

            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },

            body: JSON.stringify({
                itemId: itemId,
                message: message.trim()
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Claim submission failed");
        }

        alert("Claim submitted successfully!");

    } catch (error) {
        console.error("Claim error:", error);
        alert(error.message);
    }
}

// SEARCH AND FILTER EVENTS
document.addEventListener("DOMContentLoaded", () => {

    const searchInput = document.getElementById("searchInput");
    const categoryFilter = document.getElementById("categoryFilter");
    const typeFilter = document.getElementById("typeFilter");
    const sortFilter = document.getElementById("sortFilter");

    if (searchInput) {
        searchInput.addEventListener("input", filterItems);
    }

    if (categoryFilter) {
        categoryFilter.addEventListener("change", filterItems);
    }

    if (typeFilter) {
        typeFilter.addEventListener("change", filterItems);
    }

    if (sortFilter) {
        sortFilter.addEventListener("change", filterItems);
    }

    loadAllItems();
});
