function Identificar() {
    let numero = Number(document.getElementById("numero").value);

    numero = numero % 2
        if (numero == 0) {
            document.getElementById("Resultado").textContent = "El numero es par"
        } else {
            document.getElementById("Resultado").textContent = "El numero  es impar"
        }
    
    
}