function Comparacion() {
    let number1 = Number(document.getElementById("number1").value);
    let number2 = Number(document.getElementById("number2").value);
    let textResult = ""

    if (number1 > number2) {
        textResult = `El numero ${number1} es mayor a ${number2}`
    }else if (number1 < number2) {
        textResult = `El numero ${number1} es menor a ${number2}`
    }else{
        textResult = `El numero ${number1} es igual a ${number2}`
    }
    document.getElementById("resultado").textContent = textResult;
}