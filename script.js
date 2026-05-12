
const contenedor = document.getElementById("contenedor-servicios");
const buscador = document.getElementById("buscador");

let servicios = [];

// CARGAR JSON
fetch("servicios.json")
    .then(response => response.json())
    .then(data => {
        servicios = data;
        mostrarServicios(servicios);
    })
    .catch(error => {
        console.log("Error al cargar JSON:", error);
    });

// MOSTRAR SERVICIOS
function mostrarServicios(lista) {

    contenedor.innerHTML = "";

    if (lista.length === 0) {

        contenedor.innerHTML = `
            <p class="sin-resultados">
                No se encontraron servicios
            </p>
        `;

        return;
    }

    lista.forEach(servicio => {

        const tarjeta = document.createElement("div");
        tarjeta.classList.add("tarjeta");

        tarjeta.innerHTML = `

            <img 
                src="${servicio.imagen}" 
                alt="${servicio.nombre}" 
                class="imagen-servicio"
            >

            <div class="contenido-tarjeta">

                <h2>${servicio.nombre}</h2>

                <p class="categoria">${servicio.categoria}</p>

                <p>${servicio.descripcion}</p>

                <p>
                    <strong>Responsable:</strong> 
                    ${servicio.responsable}
                </p>

                <button onclick="mostrarDetalle(${servicio.id})">
                    Ver detalle
                </button>

                <div class="detalle" id="detalle-${servicio.id}">
                    Este servicio consiste en brindar atención
                    especializada a los adultos mayores para mejorar
                    su bienestar, salud y calidad de vida dentro
                    del hogar.
                </div>

            </div>
        `;

        contenedor.appendChild(tarjeta);

    });

}

// MOSTRAR DETALLE
function mostrarDetalle(id) {

    const detalle = document.getElementById(`detalle-${id}`);

    if (detalle.style.display === "block") {

        detalle.style.display = "none";

    } else {

        detalle.style.display = "block";

    }

}

// BUSCADOR
buscador.addEventListener("keyup", () => {

    const texto = buscador.value.toLowerCase();

    const filtrados = servicios.filter(servicio =>

        servicio.nombre.toLowerCase().includes(texto) ||

        servicio.categoria.toLowerCase().includes(texto)

    );

    mostrarServicios(filtrados);

});