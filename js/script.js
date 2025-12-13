function validateForm() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();

    if (name === "" || email === "") {
        alert("All fields are required!");
        return false;
    }
    alert("Form submitted successfully!");
    return true;
}
