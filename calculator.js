const screen = document.querySelector("#calculator-screen")
const buttons = document.querySelectorAll("#buttons")
console.log(buttons);
buttons.forEach(button=>{
    button.addEventListener('click',()=>{     
        if (button.textContent === "=") {  
              
            screen.textContent  = eval(screen.textContent)  
        } else if (button.textContent === "C") {
            screen.textContent = ""
        } else if (button.textContent === "❌") {
            screen.textContent = "0"    
        } else {
            screen.textContent = button.textContent
        }
    })
})