const p = document.querySelector(".jokes")
const error = document.querySelector(".error")
const button = document.querySelector(".get")
async function getJoke() {
    p.textContent = "Loading..."
try{
    const response = await fetch("https://icanhazdadjoke.com/", {
        headers: {"Accept": "application/json"}    })

    const data = await response.json()
    p.textContent = data.joke


}catch(error){
    error.textContent = ("Something went wrong. Try again.")
};
}



button.addEventListener("click", getJoke)