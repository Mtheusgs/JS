var numero = 15

for(var i=0;i<10;i++){
    var numero = 10;
    numero++;
    console.log(i)
}

console.log(numero);

console.log(`mostrando o valor de i = ${i}`);

for(let i=0;i<10;i++){ // i n vai está definido em fora do bloco
    var numero = 10;
    numero++;
    console.log(i)
}

console.log(numero);

console.log(`mostrando o valor de i = ${i}`);