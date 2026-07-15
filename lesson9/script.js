class Pokemon{
    constructor(name, hp, attack){
        this.name = name;
        this.hp = hp;
        this.attack = attack;
    }

    describe(){
        return `${this.name} has ${this.hp} HP`
    }
    
    takeDamage(amount){
        return `${this.name} has ${this.hp - amount} HP remaining`
    }

    isAlive(){
        return this.hp > 0
    }
}


class LegendaryPokemon extends Pokemon{
    constructor(name, hp, attack, boost){
        super(name, hp, attack)
        this.boost = boost
    } 

    powerUp(){
        this.hp += this.boost
        return `${this.name} powered up to ${ this.hp} HP`
    }

}


const pikachu = new Pokemon("Pikachu", 35, "Thunder Shock")
const mewtwo = new LegendaryPokemon("Mewtwo", 106, "Psychic", 50)

console.log(pikachu.describe())
console.log(mewtwo.describe())
console.log(pikachu.takeDamage(20))
console.log(mewtwo.takeDamage(30))
console.log(pikachu.isAlive())
console.log(mewtwo.powerUp())
console.log(pikachu.takeDamage(20))
console.log(pikachu.isAlive())