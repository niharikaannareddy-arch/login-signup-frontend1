function signup() {
    let username = document.getElementById("su_username").value;
    let email = document.getElementById("su_email").value;
    let password = document.getElementById("su_password").value;
    let confirm = document.getElementById("su_confirm").value;

    if (username === "" || email === "" || password === "" || confirm === "") {
        alert("All fields are required");
        return;
    }

    if (password !== confirm) {
        alert("Passwords do not match");
        return;
    }

    let user = {
        username: username,
        email: email,
        password: password
    };

    localStorage.setItem("user", JSON.stringify(user));
    alert("Signup successful!");
    window.location.href = "index.html";
}

function login() {
    let email = document.getElementById("li_email").value;
    let password = document.getElementById("li_password").value;

    let storedUser = JSON.parse(localStorage.getItem("user"));

    if (storedUser === null) {
        alert("No user found. Please signup first.");
        return;
    }

    if (email === storedUser.email && password === storedUser.password) {
        alert("Login successful!");
    } else {
        alert("Invalid email or password");
    }
}
