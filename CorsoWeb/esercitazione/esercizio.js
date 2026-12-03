// let numeri = [10,20,30];

// for (let valore of numeri) {
//     console.log(valore);
// }

// let persona = {nome: "Mario", eta: 30};

// for (let chiave in persona) {
//     console.log(chiave,persona[chiave]);
// }

const prompt = require("prompt-sync")();

let numero = Number(prompt("Inserisci un numero: "));

let array = [];

while (numero !== 0) {

    if (isNaN(numero)) {
        console.log("Non è un numero");
    } else {
        array.push(numero);
    }

    numero = Number(prompt("Inserisci un numero: "));
}

console.log(array);

let array_pari = [];
let array_dispari = [];

for (let i = 0; i < array.length; i++) {
    if(array[i] % 2 === 0){
        array_pari.push(array[i]);
    } else {
        array_dispari.push(array[i]);
    }
}

console.log("Array pari: ", array_pari);
console.log("Array dispari: ", array_dispari);

let somma = 0;

for (let i = 0;i<array.length;i++){
    somma +=array[i];
}

console.log("La somma di tutti i numeri inseriti è: ", somma);

if(array.length > 0){

    let massimo = array[0];
    let minimo = array[0];
    for (let i=0;i<array.length;i++){
        if(array[i] > massimo){
            massimo = array[i];
        }
        if(array[i] < minimo){
            minimo = array[i];
        }
    }
    console.log("Il massimo è: ", massimo);
    console.log("Il minimo è: ", minimo);

} else {
    console.log("Non sono stati inseriti numeri.");
}