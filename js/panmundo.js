const palabras = {

            TA: "cuánto",
            TE: "menos",
            TI: "poco",
            TO: "más",
            TU: "mucho",

            RA: "actuar",
            RE: "intercambiar",
            RI: "hacer",
            RO: "moverse",
            RU: "deshacer"

            MA: "madre",
            ME: "a mí",
            MI: "mío",
            MO: "mover",
            MU: "mucho",

            PA: "padre",
            PE: "pero",
            PI: "infinito",
            PO: "por",
            PU: "apocado",
            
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