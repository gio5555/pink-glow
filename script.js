
// CONSEJOS DE BELLEZA

function mostrarConsejo() {

    let consejos = [
        "Recuerda usar protector solar todos los días.",
        "Toma suficiente agua para mantenerte hidratada.",
        "Lava tu rostro por la mañana y por la noche.",
        "Evita tocar tu rostro con las manos sucias.",
        "Duerme bien para ayudar al cuidado de tu piel."
    ];

    let numero = Math.floor(Math.random() * consejos.length);

    document.getElementById("consejo").innerHTML = consejos[numero];
}


// FORMULARIO DE CONTACTO

document.getElementById("formulario").addEventListener("submit", function(event) {

    event.preventDefault();

    document.getElementById("respuesta").innerHTML =
        "¡Gracias por contactarnos! Tu mensaje fue recibido. 💗";

    document.getElementById("formulario").reset();

});
