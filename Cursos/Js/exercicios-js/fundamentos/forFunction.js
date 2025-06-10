var funcs = []

for(var i =0;i<10;i++){
    funcs.push(function(){
        console.log(i)
    })
}

funcs[2]() // 10


let funcs2 = []

for(let j =0;j<10;j++){
    funcs2.push(function(){
        console.log(j)
    })
}   

funcs2[2]() // 2
// A diferença é que o let tem escopo de bloco, enquanto o var não.

console.log(funcs2[2]) // [Function (anonymous)]