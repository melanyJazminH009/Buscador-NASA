document.addEventListener("DOMContentLoaded", function () {
  const inputBuscar = document.getElementById("inputBuscar");
  const btnBuscar = document.getElementById("btnBuscar");
  const contenedor = document.getElementById("contenedor");

  btnBuscar.addEventListener("click", function () {
    const texto = inputBuscar.value.trim();

    if (texto === "") {
      contenedor.innerHTML = "<p class='text-center text-danger'>Por favor escriba algo para buscar.</p>";
      return;
    }

    const URL = `https://images-api.nasa.gov/search?q=${texto}`;

    fetch(URL)
      .then(respuesta => respuesta.json())
      .then(datos => {
        const resultados = datos.collection.items;
        contenedor.innerHTML = ""; 

        if (resultados.length === 0) {
          contenedor.innerHTML = "<p class='text-center text-warning'>No se encontraron imágenes.</p>";
          return;
        }

        // CREAR FILA BOOTSTRAP
        contenedor.innerHTML = "<div class='row' id='fila'></div>";
        const fila = document.getElementById("fila");

        // RESULTADOS
        resultados.forEach(item => {
          const data = item.data[0];
          const link = item.links ? item.links[0].href : "";

          const titulo = data.title || "Sin título";
          const descripcion = data.description || "Sin descripción disponible.";
          const fecha = data.date_created ? data.date_created.slice(0, 10) : "Sin fecha";

          // CREAR LA TARJETA BOOTSTRAP
          const tarjeta = `
            <div class="col-md-4 mb-4">
              <div class="card h-100">
                <img src="${link}" class="card-img-top" alt="${titulo}">
                <div class="card-body">
                  <h5 class="card-title">${titulo}</h5>
                  <p class="card-text">${descripcion}</p>
                  <p class="card-text"><small class="text-muted">Fecha: ${fecha}</small></p>
                </div>
              </div>
            </div>
          `;

          fila.innerHTML += tarjeta;
        });
      })
      .catch(error => {
        contenedor.innerHTML = "<p class='text-center text-danger'>Ocurrió un error al buscar las imágenes.</p>";
        console.error(error);
      });
  });
});
