function Name() {
let name = document.getElementById("name").value
if (name) {
    document.getElementById("mensaje").textContent = "Hola, " + name 
} else {
    document.getElementById("mensaje").textContent = "ingrese un nombre"
}
}