function Operacion (){
let operation = document.getElementById("operacion").value.trim().toUpperCase();
let number1 = Number(document.getElementById("number1").value);
let number2 = Number(document.getElementById("number2").value);
let textResult = ""
    switch (operation) {
        case "SUMA":
            let suma  = number1 + number2
            textResult = `El resultado de la suma es: ${suma}` ;
            break;
        case "RESTA":
            let resta = number1 - number2
            textResult = `El resultado de la resta es: ${resta}`;        
            break;
        case "MULTIPLICACION":
            let multiplicacion = number1 * number2
            textResult = `El resultado de la multiplicacion es: ${multiplicacion}`;
            break;
        case "DIVISION":
            let division = number1 / number2
            textResult = `El resultado de la division es: ${division}`;
            break;
        case "POTENCIA":
            let potencia = number1 ** number2
            textResult = `El resultado de la potencia es: ${potencia}`;
            break;
        case "MODULO":
            let modulo = number1 % number2
            textResult = `El resultado de el modulo es: ${modulo}`;
            break;
        default:
            textResult = "Operación incorrecta";
            break;

        
    }
    document.getElementById("resultado").textContent = textResult;

}

