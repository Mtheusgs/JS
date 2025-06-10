const objeto ={
    nome : 'maria'
} 

console.log(typeof(objeto))

console.log(typeof(Object))

let soma= (a,b) => a+b


console.log( typeof(soma))

//podemos usar uma função pra criar vários objetos
function usuarios(nome,idade) {  
    this.nome  = nome;          //palyer.nome
    this.idade = idade
    this.falar = function(){
        console.log("Olá me nome é " + this.nome)
    }
}

const player1 = new usuarios('Miguel',14)


console.log(player1.idade)


mostrar(); // "Executou"
function mostrar() {
  console.log("Executou");
}

