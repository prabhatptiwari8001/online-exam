// Login Function
function loginCheck() {

    // Get input values
    var username = document.getElementById("username").value.trim();
    var password = document.getElementById("password").value.trim();
    var message = document.getElementById("message");

    // Check empty fields
    if (username === "" || password === "") {

        message.innerHTML = "Please fill all fields";
        message.style.color = "yellow";

        return false;
    }

    // Dummy stored user (for demo/project)
    var correctUser = "ravi";
    var correctPass = "12345";

    // Check credentials
    if (username === correctUser && password === correctPass) {

        message.innerHTML = "Login Successful";
        message.style.color = "lightgreen";

        // Save login state
        localStorage.setItem("isLoggedIn", "true");

        // Redirect after short delay
        setTimeout(function () {

            window.location.href = "home.html";

        }, 1000);

        return false;

    } else {

        message.innerHTML = "Invalid Username or Password";
        message.style.color = "red";

        return false;
    }
}