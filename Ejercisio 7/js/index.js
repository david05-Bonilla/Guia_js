function Identificar() {
    let numero = Number(document.getElementById("numero").value);

    if (numero > 0) {
        document.getElementById("Resultado").textContent = "El numero positivo"
    } else {
        document.getElementById("Resultado").textContent = "El numero negativo"
    }
    
}