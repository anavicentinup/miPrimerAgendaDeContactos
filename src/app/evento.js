const body = document.querySelector("body");
const $anchore = document.querySelector(".ancor")

body.style.height = "1000px"
body.style.background = "red"

const analizarEvento= () => {
    console.log("hiciste scroll!")
}
const analizarEventoclick= () => {
    console.log("hiciste click!")
}



window.addEventListener("scroll", analizarEvento)
window.addEventListener("click", analizarEventoclick)



const anchore = (event)=> {
event.preventDefault()
console.log("si hace click pero no lo lleva")
}

$anchore.addEventListener("click", anchore)

//REVISAR ESTO PORQUE NO FUNCIONA: 

const testeando = ()=> {
    let oracion = document.createElement("h3")
    oracion.innerHTML= `probando probando`
    oracion.setAttribute("onclick", "haciendoclick")
    document.body.appendChild(oracion)

}

const haciendoclick = () => {
    console.log("funck")
}

const numeros = [1, 2, 3, 4, 5]
numeros.forEach(numero => {
  console.log(numero)
})

const mayores = numeros.filter(num => num > 3)
// [4, 5]

const dobles = numeros.map(num => num * 2)
// [2, 4, 6, 8, 10]

console.log(dobles)
