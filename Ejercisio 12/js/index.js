function Operacion (){
let number = Number(document.getElementById("number1").value);
let textResult = ""
    switch (number) {
        case 1:
            textResult = "Lunes" ;
            break;
        case 2:
            textResult = " Martes";        
            break;
        case 3:
            textResult = "Miercoles";
            break;
        case 4:
            textResult = "Jueves";
            break;
        case 5:
            textResult = "Viernes";
            break;
        case 6:
            textResult = "Sabado";
            break;
        case 7:
            textResult = "Domingo";
            break;
        default:
            textResult = "ingrese un numero";
            break;

    }
    document.getElementById("resultado").textContent = textResult;

}

