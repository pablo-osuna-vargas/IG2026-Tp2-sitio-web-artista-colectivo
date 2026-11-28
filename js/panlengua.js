const palabras = {

            TA: "cuánto",
            TE: "menos",
            TI: "poco",
            TO: "más",
            TU: "mucho",

            RRA: "actuar",
            RRE: "intercambiar",
            RRI: "hacer",
            RRO: "moverse",
            RRU: "deshacer"

        };

        const consonante = document.getElementById("consonante");
        const vocal = document.getElementById("vocal");
        const palabra = document.getElementById("palabra");
        const significado = document.getElementById("significado");

        function actualizarPalabra() {

            let resultado = consonante.value + vocal.value;

            palabra.textContent = resultado;
            significado.textContent = palabras[resultado];

        }

        consonante.addEventListener("change", actualizarPalabra);
        vocal.addEventListener("change", actualizarPalabra);