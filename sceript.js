let users = [];

// Get DOM elements
const form          = document.getElementById("userform");
const tablebody     = document.getElementById("tablebody");
const editIndexInput = document.getElementById("editindex");

// Load saved data on page load
if (sessionStorage.getItem("users")) {
    users = JSON.parse(sessionStorage.getItem("users"));
    displayUsers();
}

// Handle form submit (add or edit)
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name  = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();

    // Optional: basic validation
    if (!name || !email) {
        alert("Please enter both name and email");
        return;
    }

    if (editIndexInput.value === "") {
        // Add new user
        users.push({ name, email });
    } else {
        // Edit existing user
        const index = parseInt(editIndexInput.value, 10);
        if (!isNaN(index) && index >= 0 && index < users.length) {
            users[index] = { name, email };
        }
        editIndexInput.value = ""; // reset edit mode
    }

    form.reset();
    saveUsers();          // save to sessionStorage
    displayUsers();
});

// Save users to sessionStorage
function saveUsers() {
    sessionStorage.setItem("users", JSON.stringify(users));
}

// Display users in table
function displayUsers() {
    tablebody.innerHTML = "";

    users.forEach((user, index) => {
        tablebody.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>
                    <div class="d-flex gap-2">
                        <button onclick="editUser(${index})" class="btn btn-warning">Edit</button>
                        <button onclick="deleteUser(${index})" class="btn btn-danger">Delete</button>
                    </div>
                </td>
            </tr>`;
    });
}

// Edit user – fill form and set edit index
function editUser(index) {
    document.getElementById("name").value  = users[index].name;
    document.getElementById("email").value = users[index].email;
    editIndexInput.value = index;
}

// Delete user
function deleteUser(index) {
    if (confirm("Are you sure you want to delete this entry?")) {
        users.splice(index, 1);
        saveUsers();       // save after delete
        displayUsers();
    }
}