function Calificacion() {
    let puntaje = Number(document.getElementById("puntaje").value);

    if (puntaje >= 90 && puntaje <= 100) {
        document.getElementById("calificacion").textContent = "La calificacion es: A"
    }
    if (puntaje >= 80 && puntaje <= 89) {
        document.getElementById("calificacion").textContent = "La calificacion es: B"
    }
    if (puntaje >= 70 && puntaje <= 79) {
        document.getElementById("calificacion").textContent = " La calificacion es: C"
    }
    if (puntaje < 70) {
        document.getElementById("calificacion").textContent = "Reprobado"
    }
    if (puntaje > 100) {
        document.getElementById("calificacion").textContent = "Coloque una calificacion correcta "
    }

}