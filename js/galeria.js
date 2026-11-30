const cartas = [
  { src: "img/carta-uno.jpg",    alt: "Carta 1 del Tarot de Xul Solar" },
  { src: "img/carta-dos.jpg",    alt: "Carta 2 del Tarot de Xul Solar" },
  { src: "img/carta-tres.jpg",   alt: "Carta 3 del Tarot de Xul Solar" },
  { src: "img/carta-cuatro.jpg", alt: "Carta 4 del Tarot de Xul Solar" },
  { src: "img/carta-cinco.jpg",  alt: "Carta 5 del Tarot de Xul Solar" },
  { src: "img/carta-seis.jpg",   alt: "Carta 6 del Tarot de Xul Solar" }
];
var imagenActual = 0;

var imagen = document.querySelector("#imagen");
var btnAnterior = document.querySelector("#anterior");
var btnSiguiente = document.querySelector("#siguiente");

btnAnterior.addEventListener("click", () => {
    cambioImagen(-1);
});

btnSiguiente.addEventListener("click", () => {
    cambioImagen(1);
});

function cambioImagen(direccion) {
    imagenActual = imagenActual + direccion;

    if (imagenActual < 0) {
        imagenActual = cartas.length - 1;
    }
    if (imagenActual >= cartas.length) {
        imagenActual = 0;
    }

    imagen.src = cartas[imagenActual].src;
    imagen.alt = cartas[imagenActual].alt;
}