const p1Name  = document.querySelector(".pokemon1 .name")
const p1Hp  = document.querySelector(".pokemon1 .hp")
const p2Name  = document.querySelector(".pokemon2 .name")
const p2Hp  = document.querySelector(".pokemon2 .hp")
const display = document.querySelector(".moves")
const attackBtn = document.querySelector(".attack")
const resetBtn = document.querySelector(".reset")






class Pokemon{
    constructor(name, hp , maxHp, attack){
        this.name = name
        this.hp = hp
        this.maxHp = maxHp
        this.attack = attack
    } 

    takeDamage(amount){
        this.hp -= amount
        if (this.hp < 0) this.hp =0
        return this.hp 
    }

    isAlive(){
        return this.hp > 0
    }
    
    getAttackDamage(){
        return Math.floor(Math.random() * 15 ) + 5;
    }
}

const pikachu = new Pokemon("Pikachu", 35, 35, 12)
const charmander = new Pokemon("Charmander", 39, 39, 10)


function createNameDisplay(){
    p1Name.textContent = pikachu.name;
    p1Hp.textContent = pikachu.hp;
    
    p2Name.textContent = charmander.name;
    p2Hp.textContent = charmander.hp;
}

function saveToStorage(){
    const list = display.querySelectorAll("li")
    const texts = Array.from(list).map(item => item.textContent)
    localStorage.setItem("list", JSON.stringify(texts))
}


function loadFromStorage(){
    try{
        const saved = JSON.parse(localStorage.getItem("list")) || []
        saved.forEach(text => {
            const li = document.createElement("li")
            li.textContent = text
            display.appendChild(li)
          })
    }catch(e){
        localStorage.clear()
    }
}


function pokemonAttack(){
    const p1 = document.createElement("li")
    const remaining1 = document.createElement('li')
    const pDamage = pikachu.getAttackDamage()
    p1.textContent = `${pikachu.name} attacks ${charmander.name} for ${pDamage} damage!`
    p2Hp.textContent =   charmander.takeDamage(pDamage)
    remaining1.textContent = `${charmander.name} has ${charmander.hp} HP remaining`


    const p2 = document.createElement("li")
    const remaining2 = document.createElement('li')

    const cDamage = charmander.getAttackDamage()
    p2.textContent = `${charmander.name} attacks ${pikachu.name} for ${cDamage} damage!`
    p1Hp.textContent = pikachu.takeDamage(cDamage)
    remaining2.textContent = `${pikachu.name} has ${pikachu.hp} HP remaining`



    display.appendChild(p1)
    display.appendChild(remaining1)
    display.appendChild(p2)
    display.appendChild(remaining2)


    saveToStorage()

    const message = document.createElement("li")
    if(!charmander.isAlive()){
        message.textContent = `${charmander.name} fainted! ${pikachu.name} wins!`
        display.appendChild(message)
        attackBtn.disabled = true
    }

    if(!pikachu.isAlive()){
        message.textContent = `${pikachu.name} fainted! ${charmander.name} wins!`
        display.appendChild(message)
        attackBtn.disabled = true
    }


}

function resetBattle(){
    pikachu.hp = pikachu.maxHp
    charmander.hp = charmander.maxHp
    display.innerHTML = ""
    localStorage.clear()
    attackBtn.disabled = false
    p1Hp.textContent = pikachu.hp
    p2Hp.textContent = charmander.hp
}

loadFromStorage()

createNameDisplay()

attackBtn.addEventListener("click", pokemonAttack)
resetBtn.addEventListener("click", resetBattle)