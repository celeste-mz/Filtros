const inst = Vue.createApp({
    data() {
        return {
            juegos: [
                { id: 1, nombre: "Hollow Knight", genero: "Action", precio: 14.99, rating: 4.9, imagen: "Images/Hollow Knight.jpg" },
                { id: 2, nombre: "Mario Kart 64", genero: "Racing", precio: 9.99, rating: 4.8, imagen: "Images/Mario Kart.jpg" },
                { id: 3, nombre: "Minecraft", genero: "Adventure", precio: 12.99, rating: 4.7, imagen: "Images/Minecraft.jpg" },
                { id: 4, nombre: "Tetris", genero: "Puzzle", precio: 7.99, rating: 4.6, imagen: "Images/Tetris.jpg" }
            ],
            generoSeleccionado: "Todos",
            ordenSeleccionado: ""
        }
    },

    computed: {
        juegosFiltrados() {
            let resultado = this.juegos;

            if (this.generoSeleccionado !== "Todos") {
                resultado = resultado.filter(juego =>
                    juego.genero.includes(this.generoSeleccionado)
                );
            }

            if (this.ordenSeleccionado === "rating") {
                resultado = resultado.sort((a, b) => b.rating - a.rating);
            }

            if (this.ordenSeleccionado === "precio") {
                resultado = resultado.sort((a, b) => a.precio - b.precio);
            }

            return resultado;
        }
    },

    methods: {
        filtrarGenero(genero) {
            this.generoSeleccionado = genero;
        }
    }
});

inst.mount("#contenedor");
