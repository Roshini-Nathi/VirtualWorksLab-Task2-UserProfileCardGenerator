document
    .getElementById("profileForm")
    .addEventListener("submit", async function (e) {

        e.preventDefault();

        const data = {
            name: document.getElementById("name").value,
            bio: document.getElementById("bio").value,
            image: document.getElementById("image").value
        };

        const response = await fetch("/profile", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        document.getElementById("profileCard").innerHTML = `
            <div class="card">
                <img src="${result.image}" alt="Profile Image">
                <h2>${result.name}</h2>
                <p>${result.bio}</p>
            </div>
        `;
    });