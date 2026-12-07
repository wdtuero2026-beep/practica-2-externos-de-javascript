/* Seleccionamos los elementos HTML */
const mensaje = document.getElementById("mensaje");
const botonCambiar = document.getElementById("btnCambiar");
const botonColor = document.getElementById("btnColor");

/* Primer boton: cambia el texto del parrafo */
botonCambiar.addEventListener("click", function() {
    mensaje.textContent = "¡El texto ha sido cambiado con JavaScript!";
});

/* Segundo boton: cambia el color del parrafo */
botonColor.addEventListener("click", function() {
    mensaje.style.color = "blue";
});