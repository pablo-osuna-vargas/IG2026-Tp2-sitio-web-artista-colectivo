const motivo = document.getElementById("motivo");

const seccionVisita = document.getElementById("seccionVisita");
const seccionPrensa = document.getElementById("seccionPrensa");

motivo.addEventListener("change", function () {
    seccionVisita.classList.add("d-none");
    seccionPrensa.classList.add("d-none");

    if (this.value === "visita") {
        seccionVisita.classList.remove("d-none");
    }

    if (this.value === "prensa") {
        seccionPrensa.classList.remove("d-none");
    }

});


const formulario = document.getElementById("formContacto");

formulario.addEventListener("submit", function(event){

    let nombre = document.getElementById("nombre").value;
    let email = document.getElementById("email").value;

    if(nombre === "" || email === ""){
        alert("Complete nombre y correo electrónico.");
        event.preventDefault();
    }

});