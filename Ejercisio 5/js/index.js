function Acceso() {
    let edad = Number(document.getElementById("edad").value);
    let permiso = document.getElementById("permiso").checked;
    if (edad >= 18 ) {
        if (edad && permiso === true) {
            document.getElementById("acceso").textContent = "Bienvenido"
        } else {
            document.getElementById("acceso").textContent = "No tiene permiso"
        }
    } else {
        document.getElementById("acceso").textContent = "NO es mayor de edad"
    }
    
    
}