const peso = 1.2;
const peso2 = Number('4.00')

console.log(Number.isInteger(peso));
console.log(Number.isInteger(peso2));

const av1 = 10
const av2 = 7

const total = av1*peso + av2*peso2;

const media = total/(peso+peso2);

console.log(media.toFixed(2));
console.log(media.toString())
console.log(Number.isInteger(media));


console.log(7/0); //infinite 

console.log('10'/2);

console.log(0.1 + 0.7);


