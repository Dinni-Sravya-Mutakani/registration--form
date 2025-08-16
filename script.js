document.getElementById("regForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let dob = new Date(document.getElementById("dob").value);
    let today = new Date();

    // Calculate age
    let age = today.getFullYear() - dob.getFullYear();
    let month = today.getMonth() - dob.getMonth();
    if (month < 0 || (month === 0 && today.getDate() < dob.getDate())) {
        age--;
    }

    // Age validation
    if (age < 18 || age > 55) {
        document.getElementById("message").innerText = "Age must be between 18 and 55!";
        return;
    }

    // Save to localStorage
    let userData = { name, email, dob: dob.toISOString().split('T')[0], age };
    localStorage.setItem("user", JSON.stringify(userData));

    document.getElementById("message").innerText = "Registration successful!";
});

// Load saved data if available
window.onload = function() {
    let savedUser = localStorage.getItem("user");
    if (savedUser) {
        savedUser = JSON.parse(savedUser);
        document.getElementById("name").value = savedUser.name;
        document.getElementById("email").value = savedUser.email;
        document.getElementById("dob").value = savedUser.dob;
    }
};