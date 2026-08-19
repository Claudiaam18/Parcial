const formulario = document.getElementById("formulario");
const lista = document.createElement("ul");
document.body.appendChild(lista);
let empleados = [];


formulario.addEventListener("submit", function(event){
    event.preventDefault();

let nombre = document.getElementById("nombre").value;
let apellido = document.getElementById("apellido").value;
let fecha = document.getElementById("fecha").value;
let nit = document.getElementById("nit").value;

if(nombre.trim() == ""){
    alert("El nombre es obligatorio.");
    event.preventDefault();
    return;
}

if(nombre.trim().length > 10){
    alert("El nombre no puede pasarse de los 10 caracteres.");
    event.preventDefault();
    return;
}

if(apellido.trim()==""){
    alert("El apellido es obligatorio.");
    event.preventDefault();
    return;
}

if(apellido.trim().length > 10){
    alert("El apellido no puede pasarse de los 10 caracteres.");
    event.preventDefault();
    return;
}

if(nit.trim()==""){
    alert("El nit es obligatorio.");
    event.preventDefault();
    return;
}

if(nit.trim().length < 8){
    alert("El nit debe tener al menos 8 caracteres.");
    event.preventDefault();
    return;
}

if(fecha.trim() == ""){
        alert("La fecha de nacimiento es obligatoria.");
        event.preventDefault();
        return;
}

let fechaNacimiento = new Date(fecha);
let hoy = new Date();

if(fechaNacimiento > hoy){
    alert("La fecha de nacimiento no puede ser mayor a la actual.");
    event.preventDefault();
    return;
}


});