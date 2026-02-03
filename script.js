// Devo scrivere un programma che stampi i numeri da 1 a 100
// Se sono multipli di 3 deve stampare “Fizz” invece del numero
// Se sono multipli di 5 deve stampare “Buzz” invece del numero
// Se sono multipli sia di 3 che di 5 deve stampare “FizzBuzz” invece del numero

// Incremento
for (let i = 1; i <= 100; i++) {
    if ((i % 3 == 0) && (i % 5 == 0)) {
        console.log('FizzBuzz'); // Stampa “FizzBuzz” per i multipli di 3 e di 5
        
    } else if (i % 3 == 0) {
        console.log('Fizz'); // Stampa “Fizz” per i multipli di 3
        
    } else if (i % 5 == 0) {
        console.log('Buzz'); // Stampa “Buzz” per i multipli di 5
        
    } else {
        console.log(i); // Se non sono ne multipli di 3 o di 5 o sia di 3 che di 5 stampa il numero
        
    }
}

//Decremento
for (let i = 100; i >= 1; i--) {
    if ((i % 3 == 0) && (i % 5 == 0)) {
        console.log('FizzBuzz'); // Stampa “FizzBuzz” per i multipli di 3 e di 5
        
    } else if (i % 3 == 0) {
        console.log('Fizz'); // Stampa “Fizz” per i multipli di 3
        
    } else if (i % 5 == 0) {
        console.log('Buzz'); // Stampa “Buzz” per i multipli di 5
        
    } else {
        console.log(i); // Se non sono ne multipli di 3 o di 5 o sia di 3 che di 5 stampa il numero
        
    }
}