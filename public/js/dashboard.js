
const API = "http://127.0.0.1:5000/api";

const token = localStorage.getItem("token");
const user = JSON.parse(localStorage.getItem("user") || "null");

async function startDashboard() {
    if (!token || !user) {
        window.location.href = "login.html";
        return;
    }

    const headers = {
        Authorization: `Bearer ${token}`
    };

    const welcome = document.getElementById("welcomeMessage");
    if (welcome) {
        welcome.textContent = `Welcome, ${user.name}!`;
    }

    const logoutBtn = document.getElementById("logoutBtn");

    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            window.location.href = "login.html";
        });
    }

    function getArray(data) {
        if (Array.isArray(data)) return data;
        if (Array.isArray(data.items)) return data.items;
        if (Array.isArray(data.claims)) return data.claims;
        return [];
    }

    async function getData(url) {
        const response = await fetch(`${API}${url}`, { headers });
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "API request failed");
        }

        return data;
    }

    function showMessage(id, message) {
        const element = document.getElementById(id);
        if (element) element.textContent = message;
    }

    async function loadDashboard() {
        try {
            // Load all items
            const itemData = await getData("/items");
            const allItems = getArray(itemData);

            const userId = String(user._id || user.id || "");

            // Compare item owner ID with logged-in user ID
            const myItems = allItems.filter(item => {
                const ownerId =
                    typeof item.reportedBy === "object"
                        ? item.reportedBy?._id
                        : item.reportedBy;

                return String(ownerId || "") === userId;
            });

            showMessage("totalItems", myItems.length);

            const itemsContainer = document.getElementById("myItems");

            if (itemsContainer) {
                itemsContainer.innerHTML = "";

                if (myItems.length === 0) {
                    itemsContainer.textContent =
                        "You have not reported any items yet.";
                } else {
                    myItems.forEach(item => {
                        const card = document.createElement("div");
                        card.className = "item-card";

                        const heading = document.createElement("h3");
                        heading.textContent = item.name;

                        const details = document.createElement("p");
                        details.textContent =
                            `Type: ${item.type} | Location: ${item.location}`;

                        const status = document.createElement("p");
                        status.textContent = `Status: ${item.status}`;

                        card.append(heading, details, status);
                        itemsContainer.appendChild(card);
                    });
                }
            }

            // Load submitted claims
            const claimsData = await getData("/claims/my");
            const claims = getArray(claimsData);

            showMessage("totalClaims", claims.length);

            const claimsContainer = document.getElementById("myClaims");

            if (claimsContainer) {
                claimsContainer.innerHTML = "";

                if (claims.length === 0) {
                    claimsContainer.textContent =
                        "You have not submitted any claims.";
                } else {
                    claims.forEach(claim => {
                        const card = document.createElement("div");
                        card.className = "item-card";

                        const heading = document.createElement("h3");
                        heading.textContent = claim.item?.name || "Item";

                        const message = document.createElement("p");
                        message.textContent = claim.message || "";

                        const status = document.createElement("p");
                        status.textContent =
                            `Claim status: ${claim.status}`;

                        card.append(heading, message, status);
                        claimsContainer.appendChild(card);
                    });
                }
            }

            await loadReceivedClaims();

        } catch (error) {
            console.error("Dashboard error:", error);
            alert("Dashboard error: " + error.message);
        }
    }

    // Load claims received on user's items
    async function loadReceivedClaims() {
        try {
            const receivedData = await getData("/claims/received");
            const received = getArray(receivedData);

            showMessage("receivedClaims", received.length);

            const container =
                document.getElementById("receivedClaimsList");

            if (!container) return;

            container.innerHTML = "";

            if (received.length === 0) {
                container.textContent = "No claims received yet.";
                return;
            }

            received.forEach(claim => {
                const card = document.createElement("div");
                card.className = "item-card";

                const heading = document.createElement("h3");
                heading.textContent =
                    claim.item?.name || "Unknown Item";

                const claimant = document.createElement("p");
                claimant.textContent =
                    `Claimed by: ${claim.claimedBy?.name || "Student"}`;

                const message = document.createElement("p");
                message.textContent =
                    `Message: ${claim.message || ""}`;

                const status = document.createElement("p");
                status.textContent = `Status: ${claim.status}`;

                card.append(heading, claimant, message, status);

                if (claim.status === "pending") {
                    const approveButton = document.createElement("button");
                    approveButton.textContent = "Approve";

                    approveButton.addEventListener("click", () => {
                        updateClaim(claim._id, "approved");
                    });

                    const rejectButton = document.createElement("button");
                    rejectButton.textContent = "Reject";

                    rejectButton.addEventListener("click", () => {
                        updateClaim(claim._id, "rejected");
                    });

                    card.append(approveButton, rejectButton);
                }

                container.appendChild(card);
            });

        } catch (error) {
            console.error("Received claims error:", error);
            showMessage("receivedClaimsList", error.message);
        }
    }

    // Approve or reject claims
    async function updateClaim(claimId, status) {
        if (!confirm(`Are you sure you want to ${status} this claim?`)) {
            return;
        }

        try {
            const response = await fetch(`${API}/claims/${claimId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ status })
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || "Could not update claim"
                );
            }

            alert(`Claim ${status} successfully!`);

            await loadDashboard();

        } catch (error) {
            alert(error.message);
        }
    }

    await loadDashboard();
}

startDashboard();
