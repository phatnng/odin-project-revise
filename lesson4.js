const book = {
    title: "Zeztz",
    author: "Bandai",
    pages:  800,
    isFinished: false
}


console.log(book.title)
console.log(book.author)
console.log(book.pages)
console.log(book.isFinished)


function getFullName(person){
    return `${person.firstName} ${person.lastName}`
}



console.log(getFullName({ firstName: "Phat", lastName: "Nguyen" }))

function isLongBook(book){
    if(book.pages > 300){
        return true
    }
    return false
}


console.log(isLongBook({pages: 299}))


const calculator = {
    add(a, b){
        return a + b
    },

    subtract(a, b){
        return a - b
    },

    multiply(a, b){
        return a * b
    },

    divide(a, b){
        return Math.floor(a / b)
    },

    describe(a,b){
        return `${this.add(a, b)}, ${this.subtract(a,b)}, ${this.multiply(a, b)}, ${this.divide(a, b)} `
    }
}


console.log(calculator.add(5, 3))       // → 8
console.log(calculator.subtract(5, 3))  // → 2
console.log(calculator.multiply(5, 3))  // → 15
console.log(calculator.divide(6, 3))    // → 2


console.log(calculator.describe(5, 3))