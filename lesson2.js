function grade(score){
    if(score >= 90){
        return "A"
    }
    else if(score >= 80){
        return "B"
    }
    else if(score >= 70){
        return "C"
    }
    else if(score >= 60){
        return "D"
    }
    else{
        return "F"
    }

}


function countDown(n){
    for(let i=n; i > 0; i--){
        console.log(i)
        if(i === 1){
            console.log("Blast off!!")
        }
    }
}

function sumTo(n){
    let sum = 0
    for(let i=0; i <= n; i++){
        sum += i
    }
    return sum
}

function repeatWord(word, times){
    let arr = []
    for(let i=0; i < times; i++ ){
        arr.push(word)
    }

    return arr.join(" ")
}

console.log(grade(85))
countDown(5)
console.log(sumTo(5))
console.log(repeatWord("hey", 3))