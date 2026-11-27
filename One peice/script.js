
const botones = document.querySelectorAll(".tab");
const paginas = document.querySelectorAll(".pagina");

// CAMBIAR DE PESTAÑA

function abrirTab(nombre) {

    paginas.forEach(pagina => {
        pagina.classList.remove("active");
    });

    botones.forEach(boton => {
        boton.classList.remove("active");
    });

    document.getElementById(nombre).classList.add("active");

    const activo = document.querySelector(
        `.tab[data-tab="${nombre}"]`
    );

    if (activo) {
        activo.classList.add("active");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

botones.forEach(boton => {
    boton.addEventListener("click", () => {
        abrirTab(boton.dataset.tab);
    });
});


// BOTÓN VER MÁS

function mostrarInfo(boton) {

    const tarjeta = boton.closest(".tarjeta");
    const informacion = tarjeta.querySelector(".extra");

    informacion.hidden = !informacion.hidden;

    boton.textContent = informacion.hidden
        ? "Ver más"
        : "Ver menos";
}


// IMÁGENES DE LOS PERSONAJES PODEROSOS

const personajesFuertes = [
    "Gol D. Roger",
    "Shanks",
    "Kaido",
    "Dracule Mihawk",
    "Monkey D. Garp",
    "Edward Newgate",
    "Marshall D. Teach"
];


// BUSCAR LA IMAGEN DE CADA PERSONAJE

async function buscarImagen(nombre, imagen) {

    const url =
        "https://api.jikan.moe/v4/characters?q=" +
        encodeURIComponent(nombre) +
        "&limit=10";

    try {

        const respuesta = await fetch(url);

        if (!respuesta.ok) {
            throw new Error("Error de conexión");
        }

        const resultado = await respuesta.json();

        const encontrados = resultado.data || [];

        // Intentar encontrar el nombre exacto
        const personaje = encontrados.find(item =>
            item.name.toLowerCase() === nombre.toLowerCase()
        );

        if (personaje) {

            const foto =
                personaje.images.webp?.image_url ||
                personaje.images.jpg?.image_url;

            if (foto) {
                imagen.src = foto;
                return;
            }
        }

        // Si no se encuentra, mostrar un aviso
        imagen.alt = "Imagen no disponible: " + nombre;

    } catch (error) {

        console.log("No se pudo cargar " + nombre);

        imagen.alt = "Imagen no disponible: " + nombre;
    }
}


// CARGAR LAS IMÁGENES INDIVIDUALMENTE

async function cargarImagenesFuertes() {

    const imagenes = document.querySelectorAll(
        "#fuertes img[data-personaje]"
    );

    for (const imagen of imagenes) {

        const nombre = imagen.dataset.personaje;

        await buscarImagen(nombre, imagen);

        // Evitar demasiadas consultas seguidas
        await new Promise(resolve =>
            setTimeout(resolve, 1200)
        );
    }
}


// INICIAR

cargarImagenesFuertes();
