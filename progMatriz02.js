let mat = []
let matSoma = []

function somarArray(array){
    let soma = 0
    for(i = 0; i < array.length; i++){
        soma += array[i]
    }
    return soma
}

for(let i = 0; i < 5; i++){
    mat[i] = []
    for(let j = 0; j < 5; j++){
        if(i % 2 === 1){
            mat[i][j] = 3
        }else{
            mat[i][j] = 7
        }
    }
}

for(let i = 0; i < 5; i++){
    matSoma[i] = somarArray(mat[i])
}

console.table(mat)
console.table(matSoma)