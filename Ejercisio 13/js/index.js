function Tablas() {
    let tabla = document.getElementById("Tablas").value; 
    for (let i = 0; i <= 10; i++) {
        console.log(`${tabla} X ${i} = ${i*tabla}`);

    }
}