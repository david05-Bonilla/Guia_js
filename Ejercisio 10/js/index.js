function Login() {
    let user = document.getElementById("user").value
    let password = document.getElementById("password").value
    if (user === "David" && password === "123456789") {
        document.getElementById("mensaje").textContent = "Bienvenido."
    } else {
        document.getElementById("mensaje").textContent = "Credenciales incorrectas"
    }

}   