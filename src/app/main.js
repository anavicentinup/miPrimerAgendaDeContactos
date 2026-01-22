//PRIMERO: detectar que voy a NECESITAR y guardar en variables

const $nameInput = document.querySelector("#name");
const $emailInput = document.getElementById("email");
const $form = document.querySelector("form");
const $contactsList = document.querySelector("tbody")
const $contactId = document.getElementById("contactId")
const $btnCancel = document.getElementById("btn-cancel")
const $btnLimpiarContacts = document.getElementById("clear-contacts")
const $welcomeContainer = document.querySelector(".welcome")
const $btnStart = document.querySelector(".btn-start")
let contacts = []
let contactsToLocalStorage = JSON.parse(localStorage.getItem("contacts"))


if (contactsToLocalStorage !== null) {//si en el localStorage hay contactos, osea es dif a null
    contacts = contactsToLocalStorage//reasigna esos contactos del ls a mis contactos
    
} else {
    contacts = []
}

const empty = contacts.length === 0 
const showWelcome = () =>{
   $welcomeContainer.style.display = empty ? "flex" : "none"
}
const showboton =()=> {
    if (contacts.length >= 1) {
     $btnLimpiarContacts.style.display = "block" 
} else{
     $btnLimpiarContacts.style.display = "none" 

}
 }
    
  
//SEGUNDO: declaracion de funciones:

const renderContact = () => {
    $contactsList.innerHTML = ""//limpia la tabla html antes de agregar un nuevo contacto
    for (let i = 0; i < contacts.length; i++) {
        //1: crear en js una fila de tabla: 
        const row = document.createElement("tr")
        //2: añadir contenido html
        row.innerHTML = `
                <td> ${contacts[i].name} </td>
                <td> ${contacts[i].email} </td>
                <td> 
                <button onclick= "updateContact('${i}')" class= btn-update> Actualizar </button>
                <button onclick = "deleteContac('${i}')" class= btn-delete> Borrar </button>
                </td>`
        //3:agregar fila a la tabla
        $contactsList.appendChild(row)//Añade un hijo a la fila
       
    }
    localStorage.setItem("contacts", JSON.stringify(contacts))
       showboton

}


const sendForm = (event) => {
    event.preventDefault()//EVITAR COMPORTAMIENTO POR DEFECTO: ENVIAR
    
    const name = $nameInput.value
    const email = $emailInput.value

    const dataContact = {
            name: name,
            email: email }

    if( name === "" || email === ""){
        alert("🚩EL CONTANTO DEBE TENER NOMBRE Y EMAIL 🚩")
        return
    }

const foundContact = contacts.find(contacts =>  contacts.email === email)

if (foundContact){
    alert("⁉️ El usuario ya existe, intentalo con un correo nuevo ⁉️")
    return
}

if (name.length < 3 || email.length < 5){
    alert("el usuario debe tener mas caracteres")
    return
}

    if ($contactId.value === "") {
        //OBJETO => tiene clave -> valor
        //array=> es un conjunto de objetos:
       contacts.push(dataContact)
       renderContact()
        //pc guarda en tu memoria, mi lista de contactos actualizada:
        console.log(contacts, "numero de contactos")
        } else {
        contacts[$contactId.value] = dataContact
        $contactId.value = ""
    }
    $form.reset()//resetea formulario->dejalo en blanco
    showboton()
    renderContact()

}

const deleteContac = (i) => {
    const valid = confirm("seguro que quieres borrar ese contacto?")
    if (valid){ 
         contacts.splice(i, 1)
    renderContact()
    console.log(i)
    }
   showboton
}

const updateContact = (index) => {
    $nameInput.value = contacts[index].name
    $emailInput.value = contacts[index].email
    $contactId.value = index

}


const clearContact = () =>{
    const valid = confirm("esta seguro que quieres borrar toditos los contactos??🥸")
 if (valid) {
    localStorage.clear("contacts")
    contacts = []
    renderContact()
    showboton()
 }
}


const cancelSendForm =() => {
    $form.reset()
}

const hidewelcome = () => {
    $welcomeContainer.style.display = "none"
}


//evento= TODO LO QUE HACE EL USUARIO EN EL NAVEGADOR=>enviar-click-arrastrar
//decidir que es lo que sucede cuando ocurre un evento
//evento SUBMIT (cuando se envia el formulario)

//CALLBACK: funcion que se ejecuta cuando sucede un evento
$form.addEventListener("submit", sendForm)
$btnCancel.addEventListener("click", cancelSendForm)
$btnLimpiarContacts.addEventListener("click", clearContact)
$btnStart.addEventListener("click", hidewelcome)
//"escuchar el evento": cuando el evento se ejecute -> ejecutar funcion "sendform"(declarada arriba)
showWelcome()
showboton()
renderContact()//hace que cuando abras la pagina aparezcan los contactos que estan
//guardados en el navegador



