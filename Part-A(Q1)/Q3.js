function sumAll(...num){
    let total=0
    for (let i of num) {
        total +=i
    }
    return total
}
console.log(sumAll(1, 2, 3, 4))