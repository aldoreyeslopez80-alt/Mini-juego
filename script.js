let contador = 0;

let imagenes = ["sk1.jpg", "sk2.jpg", "sk3.jpg"];
let indice = 0;

let img = document.getElementById("imagen");
let textoContador = document.getElementById("contador");
let mensaje = document.getElementById("mensaje");
let boton = document.getElementById("boton");

boton.addEventListener("click", function() {
  // Aumenta el contador
  contador++;
  textoContador.textContent = "Me has hecho sonreír: " + contador + " veces 😊";

  // Cambia la imagen
  indice++;
  if (indice >= imagenes.length) {
    indice = 0;
  }
  img.src = imagenes[indice];

  // Mensaje bonito
  mensaje.textContent = "Cada toque me hace pensar en ti 💖";
});
