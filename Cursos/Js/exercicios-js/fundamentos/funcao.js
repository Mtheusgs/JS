console.log(typeof(Object));//ele é uma função;


class produto{

}
console.log(typeof(produto));


//function sem retorno

function imprimirSoma (a,b){
    console.log(a+b);
}
imprimirSoma(2,3);


//function com retorno

function somadeDois(a,b){
    return a+b;
}

let soma=somadeDois(3,3)
console.log(soma);

function somadeDois(a,b=0){ //valor padrão se n for passado
    return a+b;
}

console.log(somadeDois(3));