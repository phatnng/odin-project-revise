function greet(name){
    return `Hello, ${name}! Welcome to class.`
}


function add(a, b){
    return a+b
}

function isEven(n){
    if(n % 2 === 0){
        return true
    }
    return false
}


function describe(name, age){
    return `My name is ${name} and I am ${age} years old`
}

console.log(greet("Phat"))
console.log(add(5, 3))
console.log(isEven(4))
console.log(describe("Phat", 23))