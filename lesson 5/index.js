const userInput = document.querySelector("#text")
const addButton = document.querySelector(".add-btn")
const tasksDisplay = document.querySelector(".name-container")


addButton.addEventListener("click", ()=>{
    if(userInput.value === ""){
        console.log("Please enter an item")
        return
    }

    const li = document.createElement("li")
    li.classList.add("name")
    li.textContent = userInput.value
    tasksDisplay.appendChild(li)

    userInput.value = ""
})

