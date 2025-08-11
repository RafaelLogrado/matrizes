let mat = []

for(let i = 0; i < 5; i++){
    mat[i] = []
    for(let j = 0; j < 5; j++){
        if(j % 2 === 1){
            mat[i][j] = 3
        }else{
            mat[i][j] = 5
        }
    }
}

console.table(mat)