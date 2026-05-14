function Operacion (){
let number = Number(document.getElementById("number1").value);
let textResult = ""
    switch (number) {
        case 1:
            textResult = "Hola" ;
            break;
        case 2:
            textResult = " la fecha de hoy es: 13/05/2026";        
            break;
        case 3:
            textResult = "Adios";
            break;
        default:
            textResult = "ingrese un numero";
            break;

    }
    document.getElementById("resultado").textContent = textResult;

}

