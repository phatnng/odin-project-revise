const userInput = document.querySelector("#text")
const addButton = document.querySelector(".add-btn")
const tasksDisplay = document.querySelector(".name-container")
const lists = document.querySelectorAll(".name")

function addItem() {
    if (userInput.value === "") {
      console.log("Please enter an item")
      return
    }
  
    const li = document.createElement("li")
    li.classList.add("name")
    li.textContent = userInput.value
  
    const deleteBtn = document.createElement("button")
    deleteBtn.classList.add("delete-btn")
    deleteBtn.textContent = "[x]"
    li.appendChild(deleteBtn)
    
    tasksDisplay.appendChild(li)
    userInput.value = ""
  }


addButton.addEventListener("click", addItem)


document.body.addEventListener("keydown", (e)=>{
    if(e.key === "Enter"){
        addItem()
    }
})

tasksDisplay.addEventListener("click", (e)=>{
   if(e.target.classList.contains("delete-btn")){
    e.target.parentElement.remove()
   }
})

tasksDisplay.addEventListener("mouseover", (e)=>{
   if(e.target.classList.contains("name")){
        e.target.style.backgroundColor = "red"
   }
})

tasksDisplay.addEventListener("mouseout", (e) => {
    if(e.target.classList.contains("name")){
        e.target.style.backgroundColor = ""
   }
})


