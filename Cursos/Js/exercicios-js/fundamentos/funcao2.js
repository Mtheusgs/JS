//armazenando função em uma variável

const imprimirSoma = function(a,b){
    console.log(a+b);
}

imprimirSoma(4,4);
//armazenando uma função arrow em uma variável 


const minus = (a,b) => {
    return a-b;
}

console.log(minus(4,2));
//outra forma de fazer a função arrow




const imprimirSoma2 = (a,b) => console.log(a+b); // apenas uma linha



const imprimirNomeuser = (nome) => console.log(nome);

imprimirNomeuser('matheus')

const imprimir = () => console.log('abacaxi')

imprimir();

let a = 5

const imprimirA = a => console.log(a);
 

imprimirA(a)



