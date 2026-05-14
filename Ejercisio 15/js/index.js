let f = "Fizz"
let b = "Buzz"
let fb = "FizzBuzz"
for (let i = 0; i <= 200; i++) {
    if ( i % 3 === 0 && i % 5 === 0){
        console.log(fb)
    }else if ( i % 3 === 0 ) {
    console.log(f)
    }else if (i % 5 === 0) {
        console.log(b)
    }else if ( i % 3 === 0 && i % 5 === 0){
        console.log(fb)
    }else{
        console.log(i)
    }
}

