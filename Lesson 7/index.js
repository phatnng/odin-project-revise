const userInput = document.querySelector("#text")
const addButton = document.querySelector(".add-btn")
const tasksDisplay = document.querySelector(".name-container")

function saveToStorage(){
  const items = tasksDisplay.querySelectorAll("li")
  const itemTexts = Array.from(items).map(item =>{
    return item.textContent.replace("[x]", "").trim()
  })

  localStorage.setItem("items", JSON.stringify(itemTexts))
}

function createItem(text){
  const li = document.createElement("li")
  li.classList.add("name")
  li.textContent = text

  const deleteBtn = document.createElement("button")
  deleteBtn.classList.add("delete-btn")
  deleteBtn.textContent = "[x]"
  li.appendChild(deleteBtn)

  addItem()
}

function loadFromStorage(){
  const saved = JSON.parse(localStorage.getItem("items")) || []

  saved.forEach(text => {
    const li = document.createElement("li")
    li.classList.add("name")
    li.textContent = text

    const deleteBtn = document.createElement("button")
    deleteBtn.classList.add("delete-btn")
    deleteBtn.textContent = "[x]"
    li.appendChild(deleteBtn)

    tasksDisplay.appendChild(li)
  });
}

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
    saveToStorage()

    userInput.value = ""
  }


loadFromStorage()

addButton.addEventListener("click", addItem)


document.body.addEventListener("keydown", (e)=>{
    if(e.key === "Enter"){
        addItem()
    }
})

tasksDisplay.addEventListener("click", (e)=>{
   if(e.target.classList.contains("delete-btn")){
    e.target.parentElement.remove()
    saveToStorage()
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










// function saveToStorage(){
//   const items = tasksDisplay.querySelectorAll("li")
//   const itemTexts = Array.from(items).map(item => {
//      return item.textContent.replace("[x]", "").trim()
//   })
//   localStorage.setItem("items", JSON.stringify(itemTexts))
// }

// function loadFromStorage(){
//   const saved = JSON.parse(localStorage.getItem("items")) || []

//   saved.forEach(text =>{
//     const li = document.createElement("li")
//     li.classList.add("name")
//     li.textContent = text

//     const deleteBtn = document.createElement("button")
//     deleteBtn.classList.add("delete-btn")
//     deleteBtn.textContent = "[x]"
//     li.appendChild(deleteBtn)

//     tasksDisplay.appendChild(li)
//   })

// }